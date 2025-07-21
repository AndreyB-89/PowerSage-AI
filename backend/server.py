from fastapi import FastAPI, APIRouter, HTTPException, File, UploadFile, Form
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
import uuid
from datetime import datetime
import json

# Import models and services
from models.bill_analysis import BillAnalysis, BillAnalysisCreate
from models.file_upload import FileUpload, FileUploadResponse
from models.appliance import Appliance, ApplianceCreate
from services.savings_calculator import SavingsCalculator

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "EnergyAgent API v1.0", "status": "active"}

@api_router.post("/upload")
async def upload_files(files: List[UploadFile] = File(...), sessionId: str = Form(...)):
    """
    Handle file uploads for bills and appliance labels
    """
    try:
        uploaded_files = []
        
        for file in files:
            # Generate unique filename
            file_id = str(uuid.uuid4())
            file_extension = file.filename.split('.')[-1] if '.' in file.filename else ''
            unique_filename = f"{file_id}.{file_extension}"
            
            # Determine file type
            file_type = "bill" if "bill" in file.filename.lower() or file.content_type == "application/pdf" else "appliance"
            
            # For now, we'll simulate file storage (in production, save to disk/S3)
            file_size = 0
            if hasattr(file.file, 'seek'):
                file.file.seek(0, 2)  # Seek to end
                file_size = file.file.tell()
                file.file.seek(0)  # Reset to beginning
            
            # Create file record
            file_record = FileUpload(
                sessionId=sessionId,
                fileName=file.filename,
                fileSize=file_size,
                fileType=file_type,
                filePath=unique_filename,
                processed=True  # Simulate immediate processing
            )
            
            # Save to MongoDB
            await db.file_uploads.insert_one(file_record.dict())
            
            uploaded_files.append(FileUploadResponse(
                success=True,
                fileName=file.filename,
                fileSize=file_size,
                fileType=file_type,
                processed=True,
                uploadTime=datetime.utcnow().isoformat()
            ))
        
        return {
            "success": True,
            "files": uploaded_files,
            "sessionId": sessionId
        }
        
    except Exception as e:
        logger.error(f"File upload error: {str(e)}")
        raise HTTPException(status_code=500, detail="File upload failed")

@api_router.post("/analyze", response_model=dict)
async def analyze_energy_data(analysis_request: BillAnalysisCreate):
    """
    Analyze uploaded energy data and calculate savings
    """
    try:
        # Get uploaded files for this session
        files_cursor = db.file_uploads.find({"sessionId": analysis_request.sessionId})
        files = await files_cursor.to_list(length=100)
        
        if not files:
            raise HTTPException(status_code=400, detail="No files found for this session")
        
        # Generate sample appliances for demo (in production, extract from images)
        sample_appliances = [
            SavingsCalculator.analyze_appliance(
                session_id=analysis_request.sessionId,
                name="Samsung Refrigerator RF23R",
                category="Refrigerator",
                energy_rating="B",
                consumption=320,
                age=15
            ),
            SavingsCalculator.analyze_appliance(
                session_id=analysis_request.sessionId,
                name="Bosch Washing Machine",
                category="Washing Machine",
                energy_rating="A++",
                consumption=156,
                age=3
            ),
            SavingsCalculator.analyze_appliance(
                session_id=analysis_request.sessionId,
                name="Old Air Conditioner",
                category="Air Conditioning",
                energy_rating="C",
                consumption=980,
                age=12
            )
        ]
        
        # Save appliances to database
        for appliance in sample_appliances:
            await db.appliances.insert_one(appliance.dict())
        
        # Calculate savings
        bill_analysis = SavingsCalculator.calculate_savings(
            session_id=analysis_request.sessionId,
            bill_amount=analysis_request.billAmount,
            consumption=analysis_request.consumption,
            period=analysis_request.period,
            appliances=sample_appliances
        )
        
        # Save analysis to database
        await db.bill_analyses.insert_one(bill_analysis.dict())
        
        logger.info(f"Analysis completed for session {analysis_request.sessionId}")
        
        return {
            "success": True,
            "analysisId": bill_analysis.id,
            "billAnalysis": bill_analysis.dict(),
            "appliances": [appliance.dict() for appliance in sample_appliances]
        }
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail="Analysis failed")

@api_router.get("/analysis/{session_id}")
async def get_analysis(session_id: str):
    """
    Get analysis results for a session
    """
    try:
        # Get bill analysis
        bill_analysis_doc = await db.bill_analyses.find_one({"sessionId": session_id})
        if not bill_analysis_doc:
            raise HTTPException(status_code=404, detail="Analysis not found")
        
        # Get appliances
        appliances_cursor = db.appliances.find({"sessionId": session_id})
        appliances_docs = await appliances_cursor.to_list(length=100)
        
        # Get files
        files_cursor = db.file_uploads.find({"sessionId": session_id})
        files_docs = await files_cursor.to_list(length=100)
        
        return {
            "billAnalysis": bill_analysis_doc,
            "appliances": appliances_docs,
            "files": files_docs
        }
        
    except Exception as e:
        logger.error(f"Get analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to retrieve analysis")

@api_router.post("/calculate-savings")
async def calculate_custom_savings(request_data: dict):
    """
    Calculate savings with custom parameters
    """
    try:
        session_id = request_data.get("sessionId")
        bill_data = request_data.get("billData", {})
        appliance_data = request_data.get("applianceData", [])
        
        if not session_id:
            raise HTTPException(status_code=400, detail="sessionId is required")
        
        # Convert appliance data to Appliance objects
        appliances = []
        for app_data in appliance_data:
            appliance = SavingsCalculator.analyze_appliance(
                session_id=session_id,
                name=app_data.get("name", "Unknown Appliance"),
                category=app_data.get("category", "Default"),
                energy_rating=app_data.get("energyRating", "C"),
                consumption=app_data.get("yearlyConsumption", 200),
                age=app_data.get("estimatedAge", 10)
            )
            appliances.append(appliance)
        
        # Calculate savings
        bill_analysis = SavingsCalculator.calculate_savings(
            session_id=session_id,
            bill_amount=bill_data.get("amount", 2500),
            consumption=bill_data.get("consumption", 450),
            period=bill_data.get("period", "Current Month"),
            appliances=appliances
        )
        
        return {
            "totalSavings": bill_analysis.savingsAnalysis.potentialSavings.monthly,
            "recommendations": [rec.dict() for rec in bill_analysis.savingsAnalysis.recommendations],
            "solarPotential": bill_analysis.solarPotential.dict()
        }
        
    except Exception as e:
        logger.error(f"Calculate savings error: {str(e)}")
        raise HTTPException(status_code=500, detail="Savings calculation failed")

# Health check endpoint
@api_router.get("/health")
async def health_check():
    """
    Health check endpoint
    """
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "version": "1.0.0"
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)