import pandas as pd
import numpy as np
from evidently.report import Report
from evidently.metric_preset import DataDriftPreset
from ..schemas.api_models import DriftSummary
from ..core.logging_config import logger
import os

class DriftService:
    def __init__(self, reference_data_path="ml/data/reference_data.csv"):
        # Ensure path is absolute relative to project root if running from backend/
        if not os.path.isabs(reference_data_path):
            self.reference_data_path = os.path.abspath(os.path.join(os.getcwd(), "..", reference_data_path))
        else:
            self.reference_data_path = reference_data_path
        
        logger.info(f"DriftService initialized with reference data: {self.reference_data_path}")

    def calculate_drift(self, current_data: pd.DataFrame) -> DriftSummary:
        if not os.path.exists(self.reference_data_path):
            logger.warning(f"Reference data NOT found at {self.reference_data_path}. Returning zero drift.")
            return DriftSummary(
                drift_detected=False,
                drift_score=0.0,
                number_of_drifted_features=0,
                share_of_drifted_features=0.0,
                dataset_drift=False
            )
        
        try:
            reference_data = pd.read_csv(self.reference_data_path)
            
            # Intersection of columns
            cols = [c for c in current_data.columns if c in reference_data.columns]
            reference_data = reference_data[cols]
            current_data = current_data[cols]
            
            report = Report(metrics=[DataDriftPreset()])
            report.run(reference_data=reference_data, current_data=current_data)
            
            result = report.as_dict()
            metrics = result['metrics'][0]['result']
            
            return DriftSummary(
                drift_detected=metrics['dataset_drift'],
                drift_score=metrics['drift_share'],
                number_of_drifted_features=metrics['number_of_drifted_features'],
                share_of_drifted_features=metrics['share_of_drifted_features'],
                dataset_drift=metrics['dataset_drift']
            )
        except Exception as e:
            logger.error(f"Drift calculation failed: {e}")
            return DriftSummary(
                drift_detected=False,
                drift_score=0.0,
                number_of_drifted_features=0,
                share_of_drifted_features=0.0,
                dataset_drift=False
            )
