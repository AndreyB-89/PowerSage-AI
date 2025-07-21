const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

// Upload files to backend
export const uploadFiles = async (files, sessionId) => {
  const formData = new FormData();
  
  files.forEach(file => {
    formData.append('files', file);
  });
  formData.append('sessionId', sessionId);

  const response = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return await response.json();
};

// Analyze uploaded data
export const analyzeData = async (sessionId, billAmount, consumption, period) => {
  const response = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sessionId,
      billAmount,
      consumption,
      period
    }),
  });

  if (!response.ok) {
    throw new Error(`Analysis failed: ${response.statusText}`);
  }

  return await response.json();
};

// Get analysis results
export const getAnalysis = async (sessionId) => {
  const response = await fetch(`${API_BASE}/analysis/${sessionId}`);

  if (!response.ok) {
    throw new Error(`Failed to get analysis: ${response.statusText}`);
  }

  return await response.json();
};

// Calculate custom savings
export const calculateSavings = async (data) => {
  const response = await fetch(`${API_BASE}/calculate-savings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Savings calculation failed: ${response.statusText}`);
  }

  return await response.json();
};

// Health check
export const healthCheck = async () => {
  const response = await fetch(`${API_BASE}/health`);
  return await response.json();
};