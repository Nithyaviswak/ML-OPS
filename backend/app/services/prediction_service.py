import joblib
import pandas as pd
import os
from ..schemas.api_models import PredictionInput, PredictionResponse
from ..core.logging_config import logger

class PredictionService:
    def __init__(self, model_path="ml/models/heart_disease_model.joblib"):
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
                logger.warning(f"⚠️ Model NOT found at {self.model_path}. Prediction will fail.")
        except Exception as e:
            logger.error(f"❌ Failed to load model: {e}")

    def predict(self, input_data: PredictionInput) -> PredictionResponse:
        if self.model is None:
            self._load_model()
            if self.model is None:
                logger.error("Prediction attempted without loaded model.")
                return PredictionResponse(prediction=0, probability=0.0, status="error: model_not_available")
        
        try:
            # Convert to DataFrame
            df = pd.DataFrame([input_data.model_dump()])
            
            # Predict
            prediction = int(self.model.predict(df)[0])
            probabilities = self.model.predict_proba(df)[0]
            prob = float(probabilities[prediction])
            
            logger.info(f"Prediction success - Output: {prediction} (Prob: {prob:.2f})")
            return PredictionResponse(
                prediction=prediction,
                probability=prob,
                status="success"
            )
        except Exception as e:
            logger.error(f"Prediction execution failed: {e}")
            return PredictionResponse(prediction=0, probability=0.0, status=f"error: {str(e)}")
