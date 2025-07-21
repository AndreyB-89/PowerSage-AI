import React, { useState, useCallback } from 'react';
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Alert, AlertDescription } from "./ui/alert";
import { Upload, FileText, Camera, Zap, ArrowLeft, CheckCircle2, Loader2 } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { uploadFiles, analyzeData } from '../services/api';

const BillUpload = () => {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState('upload'); // upload, processing, complete
  const [sessionId] = useState('session_' + Math.random().toString(36).substr(2, 9));

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = async (files) => {
    const fileArray = Array.from(files);
    const validFiles = fileArray.filter(file => 
      file.type.startsWith('image/') || file.type === 'application/pdf'
    );
    
    if (validFiles.length === 0) {
      alert('Please upload PDF, JPG, or PNG files only');
      return;
    }

    try {
      // Upload files to backend
      const result = await uploadFiles(validFiles, sessionId);
      
      if (result.success) {
        setUploadedFiles(prev => [...prev, ...result.files.map((file, index) => ({
          ...file,
          originalFile: validFiles[index],
          type: file.fileType
        }))]);
      }
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
    }
  };

  const processFiles = async () => {
    setProcessing(true);
    setStep('processing');
    
    try {
      // Simulate progress steps
      setProgress(20);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setProgress(40);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Analyze the data with realistic bill parameters
      const billFile = uploadedFiles.find(f => f.type === 'bill');
      const billAmount = 2847.50; // Default amount for demo
      const consumption = 485; // Default consumption for demo
      const period = "December 2024";
      
      setProgress(60);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const analysisResult = await analyzeData(sessionId, billAmount, consumption, period);
      
      setProgress(80);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (analysisResult.success) {
        // Store analysis ID for dashboard
        sessionStorage.setItem('currentSessionId', sessionId);
        sessionStorage.setItem('analysisId', analysisResult.analysisId);
        
        setProgress(100);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setStep('complete');
        
        // Navigate to dashboard after delay
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      }
    } catch (error) {
      console.error('Processing failed:', error);
      alert('Processing failed. Please try again.');
      setStep('upload');
      setProcessing(false);
    }
  };

  const removeFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-yellow-600"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
            <div className="flex items-center space-x-2">
              <Zap className="h-6 w-6 text-yellow-600" />
              <span className="text-xl font-bold text-gray-900">EnergyAgent</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {step === 'upload' && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                Upload Your Energy Documents
              </h1>
              <p className="text-lg text-gray-600">
                Upload your Yasno electricity bill and any appliance labels for personalized analysis
              </p>
            </div>

            {/* Upload Area */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Document Upload</CardTitle>
                <CardDescription>
                  Drag and drop your files here or click to browse
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    dragActive 
                      ? 'border-yellow-500 bg-yellow-50' 
                      : 'border-gray-300 hover:border-yellow-400'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Drop your files here
                  </h3>
                  <p className="text-gray-500 mb-4">
                    Support for PDF, JPG, PNG files up to 10MB each
                  </p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={handleChange}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button className="bg-yellow-600 hover:bg-yellow-700">
                      <FileText className="mr-2 h-4 w-4" />
                      Browse Files
                    </Button>
                  </label>
                </div>

                {/* File Types Guide */}
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                    <FileText className="h-8 w-8 text-blue-600" />
                    <div>
                      <h4 className="font-medium text-gray-900">Electricity Bill</h4>
                      <p className="text-sm text-gray-600">Your latest Yasno bill (PDF or photo)</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-4 bg-yellow-50 rounded-lg">
                    <Camera className="h-8 w-8 text-yellow-600" />
                    <div>
                      <h4 className="font-medium text-gray-900">Appliance Labels</h4>
                      <p className="text-sm text-gray-600">Energy efficiency labels (optional)</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Uploaded Files */}
            {uploadedFiles.length > 0 && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Uploaded Files ({uploadedFiles.length})</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {file.type === 'bill' ? (
                            <FileText className="h-6 w-6 text-blue-600" />
                          ) : (
                            <Camera className="h-6 w-6 text-yellow-600" />
                          )}
                          <div>
                            <p className="font-medium text-gray-900">{file.fileName}</p>
                            <p className="text-sm text-gray-500">
                              {(file.fileSize / 1024 / 1024).toFixed(2)} MB • {file.type === 'bill' ? 'Electricity Bill' : 'Appliance Label'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="outline" className="text-yellow-600">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            {file.processed ? 'Ready' : 'Processing'}
                          </Badge>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeFile(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Process Button */}
            {uploadedFiles.length > 0 && (
              <div className="text-center">
                <Button 
                  onClick={processFiles}
                  size="lg"
                  className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 text-lg font-semibold"
                  disabled={processing}
                >
                  <Zap className="mr-2 h-5 w-5" />
                  Analyze My Energy Usage
                </Button>
                <p className="text-sm text-gray-500 mt-2">
                  Analysis takes 30-60 seconds • Session ID: {sessionId}
                </p>
              </div>
            )}
          </>
        )}

        {step === 'processing' && (
          <div className="text-center">
            <Card className="max-w-2xl mx-auto">
              <CardHeader>
                <CardTitle className="flex items-center justify-center space-x-2">
                  <Loader2 className="h-6 w-6 animate-spin text-yellow-600" />
                  <span>Analyzing Your Energy Usage</span>
                </CardTitle>
                <CardDescription>
                  Our AI is processing your documents to find the best savings opportunities
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <Progress value={progress} className="w-full" />
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className={`p-3 rounded-lg ${progress >= 20 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>
                    <FileText className="h-6 w-6 mx-auto mb-2" />
                    <p>File Upload</p>
                  </div>
                  <div className={`p-3 rounded-lg ${progress >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>
                    <Zap className="h-6 w-6 mx-auto mb-2" />
                    <p>AI Analysis</p>
                  </div>
                  <div className={`p-3 rounded-lg ${progress >= 100 ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-600'}`}>
                    <CheckCircle2 className="h-6 w-6 mx-auto mb-2" />
                    <p>Savings Report</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {step === 'complete' && (
          <div className="text-center">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <CheckCircle2 className="h-16 w-16 text-yellow-600 mx-auto mb-6" />
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Analysis Complete!
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  We found significant savings opportunities in your energy usage
                </p>
                <Alert className="mb-6">
                  <AlertDescription className="text-left">
                    <strong>Preview:</strong> You could save up to 30% on your monthly electricity bill 
                    by optimizing your tariff plan and peak usage times.
                  </AlertDescription>
                </Alert>
                <p className="text-sm text-gray-500">
                  Redirecting to your personalized dashboard...
                </p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default BillUpload;