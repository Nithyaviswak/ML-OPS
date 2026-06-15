import mlflow
from mlflow.tracking import MlflowClient
from typing import List, Optional
from ..schemas.api_models import ExperimentRun
from ..core.logging_config import logger
from datetime import datetime
import os

class MLflowService:
    def __init__(self, tracking_uri: Optional[str] = None):
        uri = tracking_uri or os.getenv("MLFLOW_TRACKING_URI", "http://localhost:5000")
        mlflow.set_tracking_uri(uri)
        self.client = MlflowClient()
        logger.info(f"MLflowService initialized with tracking URI: {uri}")

    def get_experiment_runs(self, experiment_name: str) -> List[ExperimentRun]:
        try:
            experiment = self.client.get_experiment_by_name(experiment_name)
            if not experiment:
                logger.warning(f"Experiment '{experiment_name}' not found in MLflow.")
                return []
            
            runs = self.client.search_runs(
                experiment_ids=[experiment.experiment_id],
                order_by=["metrics.accuracy DESC"]
            )
            
            result = []
            for run in runs:
                result.append(ExperimentRun(
                    run_id=run.info.run_id,
                    experiment_id=run.info.experiment_id,
                    status=run.info.status,
                    start_time=datetime.fromtimestamp(run.info.start_time / 1000.0).isoformat(),
                    metrics=run.data.metrics,
                    params=run.data.params,
                    tags=run.data.tags
                ))
            logger.info(f"Fetched {len(result)} runs for experiment '{experiment_name}'.")
            return result
        except Exception as e:
            logger.error(f"Error fetching MLflow runs for '{experiment_name}': {e}", exc_info=True)
            return []

    def get_latest_model_version(self, model_name: str) -> list:
        try:
            versions = self.client.get_latest_versions(model_name, stages=["Production", "Staging", "None"])
            logger.info(f"Found {len(versions)} version(s) for model '{model_name}'.")
            return [v for v in versions]
        except Exception as e:
            logger.warning(f"Could not fetch model versions for '{model_name}': {e}")
            return []

