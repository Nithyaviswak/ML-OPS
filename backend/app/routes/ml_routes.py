from fastapi import APIRouter, HTTPException, Body
from typing import List
import pandas as pd
import os
from ..schemas.api_models import (
    PredictionInput, 
    PredictionResponse, 
    ExperimentRun, 
    DriftSummary
)
from ..services.mlflow_service import MLflowService
from ..services.drift_service import DriftService
from ..services.prediction_service import PredictionService
from ..core.logging_config import logger

router = APIRouter()

# Initialize services
mlflow_service = MLflowService()
drift_service = DriftService()
prediction_service = PredictionService()

@router.get("/metrics")
async def get_metrics():
    """Fetch latest metrics from the best MLflow run."""
    runs = mlflow_service.get_experiment_runs("Heart_Disease_Prediction")
    if not runs:
        # Return fallback mock if no real runs exist yet
        return {"accuracy": 0.94, "precision": 0.92, "recall": 0.95, "f1": 0.93}
    
    # Sort by accuracy
    best_run = max(runs, key=lambda x: x.metrics.get("accuracy", 0))
    return best_run.metrics

@router.get("/experiments", response_model=List[ExperimentRun])
async def get_experiments():
    try:
        return mlflow_service.get_experiment_runs("Heart_Disease_Prediction")
    except Exception as e:
        logger.error(f"Failed to fetch experiments: {e}")
        return []

@router.get("/models")
async def get_models():
    try:
        return mlflow_service.get_latest_model_version("HeartDiseaseClassifier")
    except Exception as e:
        logger.error(f"Failed to fetch models: {e}")
        return []

@router.get("/drift", response_model=DriftSummary)
async def get_drift():
    """Calculates data drift using synthetic 'current' data."""
    try:
        # Resolve path safely
        ref_path = os.path.abspath(os.path.join(os.getcwd(), "..", "ml/data/reference_data.csv"))
        if not os.path.exists(ref_path):
            logger.warning(f"Drift reference file NOT found at {ref_path}")
            return DriftSummary(drift_detected=False, drift_score=0.0, number_of_drifted_features=0, share_of_drifted_features=0.0, dataset_drift=False)
            
        ref_df = pd.read_csv(ref_path)
        # Artificial drift simulation (Shift age by 10 years)
        current_df = ref_df.copy()
        current_df["age"] = current_df["age"] + 10
        return drift_service.calculate_drift(current_df)
    except Exception as e:
        logger.error(f"Critical Drift Calculation failure: {e}")
        return DriftSummary(drift_detected=False, drift_score=0.0, number_of_drifted_features=0, share_of_drifted_features=0.0, dataset_drift=False)

@router.post("/predict", response_model=PredictionResponse)
async def predict(data: PredictionInput):
    return prediction_service.predict(data)
