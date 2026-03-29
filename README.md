# MLOps End-to-End System

Production-grade machine learning platform with real-time tracking and monitoring.

## 🚀 Quick Start (Docker)

Ensure you have Docker and Docker Compose installed.

```bash
docker-compose up --build
```

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000
- **MLflow UI**: http://localhost:5000

## 🧪 Local ML Pipeline

1. **Install dependencies**:
   ```bash
   pip install -r ml/requirements.txt
   ```

2. **Train & Register Model**:
   ```bash
   python ml/train.py
   ```
   This will train a Heart Disease model, log metrics to MLflow, and save a joblib artifact.

## 📁 System Architecture

- `frontend/`: React + Vite + Tailwind + Glassmorphism UI.
- `backend/`: FastAPI + Pydantic + CI/CD automated deployment routes.
- `ml/`: Scikit-learn models + MLflow tracking + Evidently AI drift reports.
- `docker/`: Deployment and orchestration configurations.

## 📊 Deployment

### Render / Railway
1. Push this repository to GitHub.
2. Link the repository to your hosting provider.
3. Configure `MLFLOW_TRACKING_URI` if using a remote MLflow instance.
4. Set build command to `docker-compose build` or follow platform-specific Docker guides.