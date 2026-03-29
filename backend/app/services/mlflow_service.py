import mlflow
from mlflow.tracking import MlflowClient
from typing import List
from ..schemas.api_models import ExperimentRun
from datetime import datetime

class MLflowService:
    def __init__(self, tracking_uri=None):
        import os
        uri = tracking_uri or os.getenv("MLFLOW_TRACKING_URI", "http://localhost:5000")
        mlflow.set_tracking_uri(uri)
        self.client = MlflowClient()

    def get_experiment_runs(self, experiment_name: str) -> List[ExperimentRun]:
        try:
            experiment = self.client.get_experiment_by_name(experiment_name)
            if not experiment:
                return []
            
            runs = self.client.search_runs(experiment_ids=[experiment.experiment_id])
            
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
            return result
        except Exception as e:
            print(f"Error fetching MLflow runs: {e}")
            return []

    def get_latest_model_version(self, model_name: str):
        try:
            versions = self.client.get_latest_versions(model_name, stages=["Production", "Staging", "None"])
            return [v for v in versions]
        except Exception as e:
            print(f"Error fetching model versions: {e}")
            return []
