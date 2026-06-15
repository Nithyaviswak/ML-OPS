import axios, { AxiosError } from 'axios';

// Use environment variable for API URL, fallback to localhost for dev
const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 
  ((import.meta as any).env.DEV ? 'http://localhost:8000/api' : '/api');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000, // 12s timeout for production stability
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for timing
api.interceptors.request.use((config) => {
  (config as any)._startTime = Date.now();
  return config;
});

// Response interceptor for global error handling and timing
api.interceptors.response.use(
  (response) => {
    const elapsed = Date.now() - ((response.config as any)._startTime || Date.now());
    if (elapsed > 3000) {
      console.warn(`[API Slow] ${response.config.url} took ${elapsed}ms`);
    }
    return response;
  },
  (error: AxiosError) => {
    const message = (error.response?.data as any)?.detail || error.message || 'API Connection Error';
    const status = error.response?.status;
    console.error(`[API Error] ${error.config?.url} → ${status}: ${message}`);
    return Promise.reject(error);
  }
);

// ─── Type Definitions ─────────────────────────────────────────────────────────

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  roc_auc?: number;
  source?: string;
  run_id?: string;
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

export interface ModelVersion {
  name: string;
  version: string;
  current_stage: string;
  run_id: string;
  creation_timestamp?: number;
  last_updated_timestamp?: number;
  description?: string;
}

export interface ModelsResponse {
  models: ModelVersion[];
  total: number;
  registry: string;
}

export interface DriftSummary {
  drift_detected: boolean;
  drift_score: number;
  number_of_drifted_features: number;
  share_of_drifted_features: number;
  dataset_drift: boolean;
}

export interface PredictionInput {
  age: number;
  sex: number;
  cp: number;
  trestbps: number;
  chol: number;
  fbs: number;
  restecg: number;
  thalach: number;
  exang: number;
  oldpeak: number;
}

export interface PredictionResponse {
  prediction: number;
  probability: number;
  status: string;
  risk_level?: string;
  recommendation?: string;
}

export interface HealthResponse {
  status: string;
  version: string;
  timestamp: number;
  uptime_seconds?: number;
  services: Record<string, string>;
}

// ─── API Functions ─────────────────────────────────────────────────────────────

export const checkHealth = async (): Promise<HealthResponse> => {
  const response = await api.get('/health');
  return response.data;
};

export const getMetrics = async (): Promise<ModelMetrics> => {
  const response = await api.get('/metrics');
  return response.data;
};

export const getExperiments = async (limit = 20): Promise<ExperimentRun[]> => {
  const response = await api.get('/experiments', { params: { limit } });
  return response.data;
};

export const getModels = async (): Promise<ModelsResponse> => {
  const response = await api.get('/models');
  return response.data;
};

export const getDrift = async (): Promise<DriftSummary> => {
  const response = await api.get('/drift');
  return response.data;
};

export const predict = async (data: PredictionInput): Promise<PredictionResponse> => {
  const response = await api.post('/predict', data);
  return response.data;
};

export default api;
