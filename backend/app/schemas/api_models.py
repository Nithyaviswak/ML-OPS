from pydantic import BaseModel
from typing import List, Optional, Dict

class PredictionInput(BaseModel):
    age: float
    sex: float
    cp: float
    trestbps: float
    chol: float
    fbs: float
    restecg: float
    thalach: float
    exang: float
    oldpeak: float

class PredictionResponse(BaseModel):
    prediction: int
    probability: float
    status: str
    risk_level: Optional[str] = "UNKNOWN"
    recommendation: Optional[str] = None

class MetricItem(BaseModel):
    accuracy: float
    precision: float
    recall: float
    f1: float

class ExperimentRun(BaseModel):
    run_id: str
    experiment_id: str
    status: str
    start_time: str
    metrics: Dict[str, float]
    params: Dict[str, str]
    tags: Dict[str, str]

class DriftSummary(BaseModel):
    drift_detected: bool
    drift_score: float
    number_of_drifted_features: int
    share_of_drifted_features: float
    dataset_drift: bool

class HealthResponse(BaseModel):
    status: str
    version: str
    timestamp: float
    uptime_seconds: Optional[float] = None
    services: Dict[str, str]

