import axios from 'axios';

// Use environment variable for API URL in production, fallback to localhost for dev
// Use environment variable for API URL in production, fallback to relative path or localhost
const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 
  ((import.meta as any).env.DEV ? 'http://localhost:8000/api' : '/api');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10s timeout for production stability
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.detail || error.message || 'API Connection Error';
    console.error(`[API Error] ${error.config?.url}: ${message}`);
    return Promise.reject(error);
  }
);

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
}

export interface ExperimentRun {
  run_id: string;
  experiment_id: string;
  status: string;
  start_time: string;
  metrics: Record<string, number>;
  params: Record<string, string>;
  tags: Record<string, string>;
}

export interface DriftSummary {
  drift_detected: boolean;
  drift_score: number;
  number_of_drifted_features: number;
  share_of_drifted_features: number;
}

export const getMetrics = async (): Promise<ModelMetrics> => {
  const response = await api.get('/metrics');
  return response.data;
};

export const getExperiments = async (): Promise<ExperimentRun[]> => {
  const response = await api.get('/experiments');
  return response.data;
};

export const getModels = async (): Promise<any[]> => {
  const response = await api.get('/models');
  return response.data;
};

export const getDrift = async (): Promise<DriftSummary> => {
  const response = await api.get('/drift');
  return response.data;
};

export const predict = async (data: any): Promise<any> => {
  const response = await api.post('/predict', data);
  return response.data;
};

export default api;
