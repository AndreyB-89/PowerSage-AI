from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class FileUpload(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sessionId: str
    fileName: str
    fileSize: int
    fileType: str  # "bill" or "appliance"
    filePath: Optional[str] = None
    processed: bool = False
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class FileUploadResponse(BaseModel):
    success: bool
    fileName: str
    fileSize: int
    fileType: str
    processed: bool
    uploadTime: str