import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import joblib
import mlflow
import mlflow.sklearn
from mlflow.tracking import MlflowClient
import os
from sklearn.datasets import make_classification

# Configure MLflow
MLFLOW_URI = os.getenv("MLFLOW_TRACKING_URI", "http://localhost:5000")
mlflow.set_tracking_uri(MLFLOW_URI)
mlflow.set_experiment("Heart_Disease_Prediction")

def generate_data():
    X, y = make_classification(
        n_samples=1000, 
        n_features=10, 
        n_informative=8, 
        n_redundant=2, 
        random_state=42
    )
    feature_names = [
        "age", "sex", "cp", "trestbps", "chol", 
        "fbs", "restecg", "thalach", "exang", "oldpeak"
    ]
    df = pd.DataFrame(X, columns=feature_names)
    df['target'] = y
    return df

def train_model():
    print("Generating synthetic heart disease data...")
    df = generate_data()
    
    # Save reference data for Evidently
    os.makedirs("ml/data", exist_ok=True)
    df.to_csv("ml/data/reference_data.csv", index=False)
    
    X = df.drop('target', axis=1)
    y = df['target']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    try:
        with mlflow.start_run() as run:
            params = {
                "n_estimators": 100,
                "max_depth": 5,
                "random_state": 42
            }
            mlflow.log_params(params)
            
            model = RandomForestClassifier(**params)
            model.fit(X_train, y_train)
            
            # Predictions
            y_pred = model.predict(X_test)
            
            # Metrics
            metrics = {
                "accuracy": accuracy_score(y_test, y_pred),
                "precision": precision_score(y_test, y_pred),
                "recall": recall_score(y_test, y_pred),
                "f1": f1_score(y_test, y_pred)
            }
            mlflow.log_metrics(metrics)
            print(f"Metrics: {metrics}")
            
            # Save model locally
            os.makedirs("ml/models", exist_ok=True)
            model_path = "ml/models/heart_disease_model.joblib"
            joblib.dump(model, model_path)
            
            # Log model to MLflow
            mlflow.sklearn.log_model(model, "model", registered_model_name="HeartDiseaseClassifier")
            
            print(f"Model saved to {model_path} and registered in MLflow.")
            return run.info.run_id
    except Exception as e:
        print(f"❌ MLflow Tracking Error: {e}")
        print("💡 Continuing with local model save only.")
        # Local save fallback
        os.makedirs("ml/models", exist_ok=True)
        model_path = "ml/models/heart_disease_model.joblib"
        model = RandomForestClassifier(n_estimators=100, max_depth=5)
        model.fit(X_train, y_train)
        joblib.dump(model, model_path)
        return "local_run"

if __name__ == "__main__":
    train_model()
