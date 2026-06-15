import joblib
import pandas as pd
import numpy as np
import os
from ..schemas.api_models import PredictionInput, PredictionResponse
from ..core.logging_config import logger

class PredictionService:
    def __init__(self, model_path: str = "ml/models/heart_disease_model.joblib"):
        # Path resolution relative to project root
        if not os.path.isabs(model_path):
            self.model_path = os.path.abspath(os.path.join(os.getcwd(), "..", model_path))
        else:
            self.model_path = model_path
            
        self.model = None
        self._load_model()

    def _load_model(self):
        try:
            if os.path.exists(self.model_path):
                self.model = joblib.load(self.model_path)
                logger.info(f"✅ Model loaded successfully from {self.model_path}")
            else:
                logger.warning(f"⚠️ Model NOT found at {self.model_path}. Prediction service running in degraded mode.")
        except Exception as e:
            logger.error(f"❌ Failed to load model: {e}", exc_info=True)

    def _get_risk_level(self, probability: float) -> tuple[str, str]:
        """Return (risk_level, recommendation) based on probability."""
        if probability >= 0.75:
            return "HIGH", "Immediate cardiology consultation recommended. Further diagnostic testing required."
        elif probability >= 0.5:
            return "MODERATE", "Schedule follow-up within 30 days. Lifestyle modifications advised."
        elif probability >= 0.25:
            return "LOW-MODERATE", "Annual monitoring recommended. Maintain healthy lifestyle."
        else:
            return "LOW", "Continue regular check-ups. Current cardiovascular risk is minimal."

    def predict(self, input_data: PredictionInput) -> PredictionResponse:
        if self.model is None:
            self._load_model()
            if self.model is None:
                logger.error("Prediction attempted without a loaded model.")
                return PredictionResponse(
                    prediction=0, probability=0.0, status="error: model_not_available",
                    risk_level="UNKNOWN", recommendation="Model unavailable. Please ensure training has been completed."
                )
        
        try:
            df = pd.DataFrame([input_data.model_dump()])
            
            prediction = int(self.model.predict(df)[0])
            probabilities = self.model.predict_proba(df)[0]
            # Use probability of positive class (heart disease = 1)
            prob_positive = float(probabilities[1]) if len(probabilities) > 1 else float(probabilities[0])
            
            risk_level, recommendation = self._get_risk_level(prob_positive)
            
            logger.info(f"Prediction: {prediction} | Probability: {prob_positive:.3f} | Risk: {risk_level}")
            return PredictionResponse(
                prediction=prediction,
                probability=prob_positive,
                status="success",
                risk_level=risk_level,
                recommendation=recommendation
            )
        except Exception as e:
            logger.error(f"Prediction execution failed: {e}", exc_info=True)
            return PredictionResponse(
                prediction=0, probability=0.0, status=f"error: {str(e)}",
                risk_level="UNKNOWN", recommendation="Prediction failed. Please check input data."
            )

