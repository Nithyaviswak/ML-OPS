import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score, 
    roc_auc_score, confusion_matrix
)
import joblib
import mlflow
import mlflow.sklearn
from mlflow.tracking import MlflowClient
import os
import sys
from sklearn.datasets import make_classification

# --- Path Setup ---
# Resolve paths relative to project root, regardless of CWD
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
DATA_DIR = os.path.join(PROJECT_ROOT, "ml", "data")
MODEL_DIR = os.path.join(PROJECT_ROOT, "ml", "models")

# Configure MLflow
MLFLOW_URI = os.getenv("MLFLOW_TRACKING_URI", f"sqlite:///{os.path.join(PROJECT_ROOT, 'ml', 'mlflow.db')}")
mlflow.set_tracking_uri(MLFLOW_URI)
EXPERIMENT_NAME = "Heart_Disease_Prediction"
mlflow.set_experiment(EXPERIMENT_NAME)

print(f"📊 MLflow Tracking URI: {MLFLOW_URI}")
print(f"📁 Data Directory: {DATA_DIR}")
print(f"📁 Model Directory: {MODEL_DIR}")


def generate_data() -> pd.DataFrame:
    """Generate synthetic heart disease dataset and save as reference data."""
    X, y = make_classification(
        n_samples=1500,
        n_features=10,
        n_informative=8,
        n_redundant=2,
        random_state=42,
        class_sep=1.2
    )
    feature_names = [
        "age", "sex", "cp", "trestbps", "chol",
        "fbs", "restecg", "thalach", "exang", "oldpeak"
    ]
    df = pd.DataFrame(X, columns=feature_names)
    df['target'] = y
    return df


def train_model():
    print("\n🔄 Generating synthetic heart disease dataset...")
    df = generate_data()

    # Save reference data for Evidently drift detection
    os.makedirs(DATA_DIR, exist_ok=True)
    ref_path = os.path.join(DATA_DIR, "reference_data.csv")
    # Save reference WITHOUT target column for drift analysis
    df.drop(columns=["target"]).to_csv(ref_path, index=False)
    print(f"✅ Reference data saved: {ref_path} ({len(df)} rows)")

    X = df.drop("target", axis=1)
    y = df["target"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    params = {
        "n_estimators": 150,
        "max_depth": 7,
        "min_samples_split": 5,
        "min_samples_leaf": 2,
        "random_state": 42
    }

    try:
        with mlflow.start_run() as run:
            mlflow.log_params(params)
            mlflow.set_tag("model_type", "RandomForestClassifier")
            mlflow.set_tag("dataset", "synthetic_heart_disease")
            mlflow.set_tag("framework", "scikit-learn")

            print(f"\n🏋️ Training RandomForestClassifier (n_estimators={params['n_estimators']})...")
            model = RandomForestClassifier(**params)
            model.fit(X_train, y_train)

            # === Predictions ===
            y_pred = model.predict(X_test)
            y_prob = model.predict_proba(X_test)[:, 1]

            # === Core Metrics ===
            metrics = {
                "accuracy": float(accuracy_score(y_test, y_pred)),
                "precision": float(precision_score(y_test, y_pred)),
                "recall": float(recall_score(y_test, y_pred)),
                "f1": float(f1_score(y_test, y_pred)),
                "roc_auc": float(roc_auc_score(y_test, y_prob)),
            }

            # === Cross-validation ===
            cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
            cv_scores = cross_val_score(model, X, y, cv=cv, scoring="accuracy", n_jobs=-1)
            metrics["cv_accuracy_mean"] = float(cv_scores.mean())
            metrics["cv_accuracy_std"] = float(cv_scores.std())

            # === Confusion Matrix ===
            tn, fp, fn, tp = confusion_matrix(y_test, y_pred).ravel()
            metrics["true_positives"] = int(tp)
            metrics["false_positives"] = int(fp)
            metrics["true_negatives"] = int(tn)
            metrics["false_negatives"] = int(fn)

            mlflow.log_metrics(metrics)

            # === Feature Importance ===
            importance_dict = dict(zip(X.columns, model.feature_importances_))
            for feat, imp in importance_dict.items():
                mlflow.log_metric(f"importance_{feat}", float(imp))

            print(f"\n📈 Results:")
            print(f"   Accuracy : {metrics['accuracy']:.4f}")
            print(f"   Precision: {metrics['precision']:.4f}")
            print(f"   Recall   : {metrics['recall']:.4f}")
            print(f"   F1 Score : {metrics['f1']:.4f}")
            print(f"   ROC-AUC  : {metrics['roc_auc']:.4f}")
            print(f"   CV Acc   : {metrics['cv_accuracy_mean']:.4f} ± {metrics['cv_accuracy_std']:.4f}")

            # === Save model locally ===
            os.makedirs(MODEL_DIR, exist_ok=True)
            model_path = os.path.join(MODEL_DIR, "heart_disease_model.joblib")
            joblib.dump(model, model_path)
            print(f"\n💾 Model saved locally: {model_path}")

            # === Register in MLflow ===
            mlflow.sklearn.log_model(
                model, "model",
                registered_model_name="HeartDiseaseClassifier",
                input_example=X_test.iloc[:1]
            )
            print(f"✅ Model registered in MLflow as 'HeartDiseaseClassifier'")
            print(f"🔗 Run ID: {run.info.run_id}")
            return run.info.run_id

    except Exception as e:
        print(f"\n❌ MLflow Tracking Error: {e}")
        print("💡 Falling back to local-only model save...")
        os.makedirs(MODEL_DIR, exist_ok=True)
        model = RandomForestClassifier(**params)
        model.fit(X_train, y_train)
        model_path = os.path.join(MODEL_DIR, "heart_disease_model.joblib")
        joblib.dump(model, model_path)
        print(f"✅ Model saved locally at: {model_path}")
        return "local_run"


if __name__ == "__main__":
    run_id = train_model()
    print(f"\n🎉 Training complete! Run ID: {run_id}")

