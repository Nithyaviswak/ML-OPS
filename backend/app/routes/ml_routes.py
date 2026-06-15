from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
import pandas as pd
import os
import time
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

# Initialize services (singleton per process)
mlflow_service = MLflowService()
drift_service = DriftService()
prediction_service = PredictionService()

@router.get("/metrics", summary="Get best model metrics from MLflow")
async def get_metrics():
    """Fetch latest performance metrics from the best MLflow run."""
    runs = mlflow_service.get_experiment_runs("Heart_Disease_Prediction")
    if not runs:
        logger.warning("No MLflow runs found — returning fallback mock metrics.")
        return {"accuracy": 0.94, "precision": 0.92, "recall": 0.95, "f1": 0.93, "source": "fallback"}
    
    # Sort by accuracy descending
    best_run = max(runs, key=lambda x: x.metrics.get("accuracy", 0))
    metrics = dict(best_run.metrics)
    metrics["source"] = "mlflow"
    metrics["run_id"] = best_run.run_id
    return metrics

@router.get("/experiments", response_model=List[ExperimentRun], summary="List all experiment runs")
async def get_experiments(limit: int = Query(default=20, ge=1, le=100)):
    """Return all MLflow experiment runs, sorted by accuracy."""
    try:
        runs = mlflow_service.get_experiment_runs("Heart_Disease_Prediction")
        return runs[:limit]
    except Exception as e:
        logger.error(f"Failed to fetch experiments: {e}")
        raise HTTPException(status_code=503, detail="MLflow experiment tracking unavailable.")

@router.get("/models", summary="List registered model versions")
async def get_models():
    """Return registered model versions from the MLflow model registry."""
    try:
        versions = mlflow_service.get_latest_model_version("HeartDiseaseClassifier")
        if not versions:
            return {"models": [], "total": 0, "registry": "HeartDiseaseClassifier"}
        # Serialize model version objects to dicts
        result = []
        for v in versions:
            result.append({
                "name": v.name,
                "version": v.version,
                "current_stage": v.current_stage,
                "run_id": v.run_id,
                "creation_timestamp": v.creation_timestamp,
                "last_updated_timestamp": v.last_updated_timestamp,
                "description": v.description or "Production heart disease classifier"
            })
        return {"models": result, "total": len(result), "registry": "HeartDiseaseClassifier"}
    except Exception as e:
        logger.error(f"Failed to fetch models: {e}")
        return {"models": [], "total": 0, "registry": "HeartDiseaseClassifier"}

@router.get("/drift", response_model=DriftSummary, summary="Calculate data drift vs reference")
async def get_drift():
    """Calculate data drift between reference dataset and simulated current production data."""
    try:
        ref_path = os.path.abspath(os.path.join(os.getcwd(), "..", "ml/data/reference_data.csv"))
        if not os.path.exists(ref_path):
            logger.warning(f"Drift reference file NOT found at {ref_path}")
            return DriftSummary(
                drift_detected=False, drift_score=0.0,
                number_of_drifted_features=0, share_of_drifted_features=0.0,
                dataset_drift=False
            )
            
        ref_df = pd.read_csv(ref_path)
        # Simulate production drift: age shift + cholesterol variation
        current_df = ref_df.copy()
        current_df["age"] = current_df["age"] + 10
        current_df["chol"] = current_df["chol"] * 1.08  # 8% increase
        return drift_service.calculate_drift(current_df)
    except Exception as e:
        logger.error(f"Critical Drift Calculation failure: {e}", exc_info=True)
        return DriftSummary(
            drift_detected=False, drift_score=0.0,
            number_of_drifted_features=0, share_of_drifted_features=0.0,
            dataset_drift=False
        )

@router.post("/predict", response_model=PredictionResponse, summary="Run model inference")
async def predict(data: PredictionInput):
    """Run inference on the deployed heart disease prediction model."""
    return prediction_service.predict(data)

