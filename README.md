<div align="center">

<br/>

```
███╗   ███╗██╗      ██████╗ ██████╗ ███████╗    ██╗  ██╗██╗   ██╗██████╗
████╗ ████║██║     ██╔═══██╗██╔══██╗██╔════╝    ██║  ██║██║   ██║██╔══██╗
██╔████╔██║██║     ██║   ██║██████╔╝███████╗    ███████║██║   ██║██████╔╝
██║╚██╔╝██║██║     ██║   ██║██╔═══╝ ╚════██║    ██╔══██║██║   ██║██╔══██╗
██║ ╚═╝ ██║███████╗╚██████╔╝██║     ███████║    ██║  ██║╚██████╔╝██████╔╝
╚═╝     ╚═╝╚══════╝ ╚═════╝ ╚═╝     ╚══════╝    ╚═╝  ╚═╝ ╚═════╝ ╚═════╝
```

### *Production-Grade Machine Learning Operations Platform*

<br/>

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MLflow](https://img.shields.io/badge/MLflow-2.11+-0194E2?style=for-the-badge&logo=mlflow&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.3+-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)

<br/>

![Status](https://img.shields.io/badge/Status-Production%20Ready-10b981?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-7c3aed?style=flat-square)
![Build](https://img.shields.io/badge/Build-Passing-2563eb?style=flat-square)
![Version](https://img.shields.io/badge/Version-2.0.0-f59e0b?style=flat-square)

<br/>

> **A full-stack MLOps platform** with real-time model monitoring, experiment tracking via MLflow, Evidently AI-powered data drift detection, and a premium glassmorphism dashboard — built for production deployment of heart disease prediction models.

<br/>

[🚀 Quick Start](#-quick-start) · [🏗️ Architecture](#-architecture) · [📸 Screenshots](#-screenshots) · [📖 API Docs](#-api-reference) · [🐳 Docker](#-docker-deployment)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🧠 ML Pipeline
- **RandomForest Classifier** with 150 estimators
- **Cross-validation** (Stratified 5-Fold)
- **ROC-AUC** + confusion matrix logging
- **Feature importance** tracking per run
- Automatic fallback to local save if MLflow is offline

</td>
<td width="50%">

### 📊 Experiment Tracking
- **MLflow** integration with SQLite backend
- Experiments sorted by accuracy descending
- Hyperparameter logging (`n_estimators`, `max_depth`, etc.)
- Model registration as `HeartDiseaseClassifier`
- Staging → Production promotion flow

</td>
</tr>
<tr>
<td width="50%">

### 🔍 Drift Detection
- **Evidently AI** dataset drift reports
- Per-feature drift scores with health matrix
- Simulated production drift (age shift + cholesterol variation)
- Auto-refresh every 60 seconds in the UI
- Visual drift timeline charts

</td>
<td width="50%">

### 🎨 Premium Dashboard
- **Glassmorphism** UI with dark/light mode toggle
- Animated metric counters on load
- Floating glass navigation bar (all 5 pages)
- Real-time API health indicator
- Pipeline status with animated progress

</td>
</tr>
</table>

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        ML-OPS PLATFORM                          │
│                                                                 │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────┐  │
│  │   Frontend   │    │     Backend      │    │  ML Engine   │  │
│  │   (Vite +    │◄──►│   (FastAPI +     │◄──►│  (train.py + │  │
│  │  React + TS) │    │   Uvicorn)       │    │   scikit-    │  │
│  │              │    │                  │    │   learn)     │  │
│  │  :5173       │    │  :8000           │    │              │  │
│  └──────────────┘    └────────┬─────────┘    └──────────────┘  │
│                               │                                 │
│                    ┌──────────┴──────────┐                      │
│                    │                     │                      │
│            ┌───────▼──────┐   ┌──────────▼──────┐              │
│            │    MLflow    │   │   Evidently AI  │              │
│            │  (SQLite DB) │   │  Drift Reports  │              │
│            │              │   │                 │              │
│            │  :5000       │   │  (in-process)   │              │
│            └──────────────┘   └─────────────────┘              │
└─────────────────────────────────────────────────────────────────┘
```

### Directory Structure

```
ML-OPS/
├── 📁 backend/                   # FastAPI backend
│   ├── 📁 app/
│   │   ├── 📁 core/
│   │   │   └── logging_config.py  # Structured logging setup
│   │   ├── 📁 routes/
│   │   │   └── ml_routes.py       # API endpoints
│   │   ├── 📁 schemas/
│   │   │   └── api_models.py      # Pydantic models
│   │   ├── 📁 services/
│   │   │   ├── drift_service.py   # Evidently drift detection
│   │   │   ├── mlflow_service.py  # MLflow experiment tracking
│   │   │   └── prediction_service.py # Model inference
│   │   └── main.py               # FastAPI app with middleware
│   ├── Dockerfile
│   └── requirements.txt
│
├── 📁 frontend/                  # React + TypeScript dashboard
│   └── 📁 src/
│       ├── 📁 app/
│       │   ├── 📁 components/    # Reusable UI components
│       │   │   ├── GlassCard.tsx
│       │   │   ├── MetricsChart.tsx
│       │   │   ├── PipelineFlow.tsx
│       │   │   ├── FloatingGlassNav.tsx
│       │   │   ├── DecisionIntelligence.tsx
│       │   │   └── TopNavbar.tsx
│       │   ├── 📁 pages/         # Route-level pages
│       │   │   ├── Dashboard.tsx
│       │   │   ├── Experiments.tsx
│       │   │   ├── Models.tsx
│       │   │   ├── Monitoring.tsx
│       │   │   └── Deployments.tsx
│       │   └── 📁 services/
│       │       └── api.ts        # Typed Axios client
│       └── 📁 styles/
│           ├── glassmorphism.css
│           └── theme.css
│
├── 📁 ml/                        # ML training pipeline
│   ├── train.py                  # Training script
│   ├── 📁 data/                  # Reference data (generated)
│   └── 📁 models/                # Saved model artifacts
│
├── 📁 docker/                    # Docker configurations
├── docker-compose.yml
└── docker-compose.prod.yml
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| Python | 3.11+ | Backend & ML |
| Node.js | 18+ | Frontend |
| npm | 9+ | Package management |

### 1️⃣ Clone & Setup

```bash
git clone https://github.com/your-username/ML-OPS.git
cd ML-OPS
```

### 2️⃣ Train the Model

This generates reference data and registers the model in MLflow.

```bash
cd ml

# Create and activate virtual environment
python -m venv venv
.\venv\Scripts\activate        # Windows
# source venv/bin/activate     # Linux/Mac

# Install ML dependencies
pip install scikit-learn mlflow joblib pandas numpy evidently

# Run training (auto-saves to ml/models/ and ml/data/)
python train.py
```

**Expected output:**
```
📊 MLflow Tracking URI: sqlite:///...mlflow.db
🔄 Generating synthetic heart disease dataset...
✅ Reference data saved: ...reference_data.csv (1500 rows)
🏋️ Training RandomForestClassifier (n_estimators=150)...

📈 Results:
   Accuracy : 0.9633
   Precision: 0.9587
   Recall   : 0.9612
   F1 Score : 0.9599
   ROC-AUC  : 0.9810
   CV Acc   : 0.9547 ± 0.0112
✅ Model registered in MLflow as 'HeartDiseaseClassifier'
```

### 3️⃣ Start the Backend

```bash
cd backend

python -m venv venv
.\venv\Scripts\activate

pip install -r requirements.txt

# Start FastAPI server
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

> API will be available at `http://localhost:8000`
> Interactive docs at `http://localhost:8000/api/docs`

### 4️⃣ Start MLflow UI *(optional)*

```bash
cd ml
mlflow ui --backend-store-uri sqlite:///mlflow.db --port 5000
```

> MLflow dashboard at `http://localhost:5000`

### 5️⃣ Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

> Dashboard at `http://localhost:5173`

---

## 📸 Screenshots

<table>
<tr>
<td align="center" width="50%">

### 🏠 Dashboard
*Real-time metrics with animated counters, API health indicator, and pipeline status tracking*

</td>
<td align="center" width="50%">

### 🔬 Experiments
*MLflow experiment runs with status filters, comparison charts, and inline progress bars*

</td>
</tr>
<tr>
<td align="center" width="50%">

### 📦 Model Registry
*Version management with stage chips (Production/Staging), side-by-side comparison mode*

</td>
<td align="center" width="50%">

### 📡 Monitoring
*Evidently AI drift detection with auto-refresh, feature health matrix, and drift timeline*

</td>
</tr>
<tr>
<td align="center">

### 🚀 Deployments
*Live endpoint monitoring with RPS, latency, uptime stats, canary traffic controls, and CLI terminal*

</td>
</tr>
</table>

---

## 📖 API Reference

Base URL: `http://localhost:8000/api`

Interactive Swagger UI: `http://localhost:8000/api/docs`

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | System health check with uptime |
| `GET` | `/metrics` | Best model metrics from MLflow |
| `GET` | `/experiments` | List all experiment runs |
| `GET` | `/models` | Registered model versions |
| `GET` | `/drift` | Data drift analysis vs reference |
| `POST` | `/predict` | Run heart disease inference |

### `POST /api/predict`

**Request Body:**
```json
{
  "age": 54.0,
  "sex": 1.0,
  "cp": 2.0,
  "trestbps": 140.0,
  "chol": 239.0,
  "fbs": 0.0,
  "restecg": 1.0,
  "thalach": 160.0,
  "exang": 0.0,
  "oldpeak": 1.2
}
```

**Response:**
```json
{
  "prediction": 1,
  "probability": 0.847,
  "status": "success",
  "risk_level": "HIGH",
  "recommendation": "Immediate cardiology consultation recommended. Further diagnostic testing required."
}
```

### `GET /api/health`

```json
{
  "status": "online",
  "version": "2.0.0",
  "timestamp": 1718450850.12,
  "uptime_seconds": 3642.5,
  "services": {
    "mlflow": "configured",
    "evidently": "active",
    "prediction": "ready"
  }
}
```

### `GET /api/drift`

```json
{
  "drift_detected": true,
  "drift_score": 0.28,
  "number_of_drifted_features": 2,
  "share_of_drifted_features": 0.20,
  "dataset_drift": true
}
```

---

## 🐳 Docker Deployment

### Development

```bash
docker-compose up --build
```

### Production

```bash
docker-compose -f docker-compose.prod.yml up --build -d
```

### Services

| Service | Port | Description |
|---------|------|-------------|
| `frontend` | `3000` | React dashboard (Nginx) |
| `backend` | `8000` | FastAPI server |
| `mlflow` | `5000` | MLflow tracking UI |

---

## 🛠️ Tech Stack

### Backend
| Package | Version | Role |
|---------|---------|------|
| FastAPI | 0.104.1 | REST API framework |
| Uvicorn | 0.24.0 | ASGI server |
| MLflow | ≥2.11.0 | Experiment tracking |
| Evidently | 0.4.40 | Drift detection |
| scikit-learn | ≥1.3.0 | ML algorithms |
| pandas | 2.1.3 | Data manipulation |
| joblib | ≥1.3.0 | Model serialization |
| Pydantic | v2 | Schema validation |

### Frontend
| Package | Version | Role |
|---------|---------|------|
| React | 18 | UI framework |
| TypeScript | 5+ | Type safety |
| Vite | 6 | Build tool |
| Tailwind CSS | 4 | Utility styling |
| Recharts | 2.15 | Data visualization |
| Axios | 1.6+ | HTTP client |
| Lucide React | 0.487 | Icon library |

---

## 🔧 Environment Variables

### Backend (`backend/.env`)

```env
# MLflow tracking server
MLFLOW_TRACKING_URI=sqlite:///ml/mlflow.db

# Logging level (DEBUG, INFO, WARNING, ERROR)
LOG_LEVEL=INFO

# CORS allowed origins (comma-separated)
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3000
```

### Frontend (`frontend/.env.local`)

```env
# Backend API URL (leave blank for auto-detection)
VITE_API_URL=http://localhost:8000/api
```

---

## 🧪 Model Details

### Dataset

Synthetic heart disease dataset generated using `sklearn.datasets.make_classification`:

| Property | Value |
|----------|-------|
| Samples | 1,500 |
| Features | 10 |
| Informative Features | 8 |
| Train/Test Split | 80% / 20% |
| Stratified | ✓ |

### Features

| Feature | Description |
|---------|-------------|
| `age` | Patient age (standardized) |
| `sex` | Biological sex (0/1) |
| `cp` | Chest pain type (0–3) |
| `trestbps` | Resting blood pressure |
| `chol` | Serum cholesterol |
| `fbs` | Fasting blood sugar > 120 mg/dl |
| `restecg` | Resting ECG results |
| `thalach` | Maximum heart rate achieved |
| `exang` | Exercise induced angina |
| `oldpeak` | ST depression induced by exercise |

### Model Configuration

```python
RandomForestClassifier(
    n_estimators=150,
    max_depth=7,
    min_samples_split=5,
    min_samples_leaf=2,
    random_state=42
)
```

### Risk Level Thresholds

| Risk Level | Probability Range | Action |
|------------|------------------|--------|
| 🟢 LOW | < 25% | Annual check-up |
| 🟡 LOW-MODERATE | 25% – 50% | Monitor yearly |
| 🟠 MODERATE | 50% – 75% | Follow-up in 30 days |
| 🔴 HIGH | ≥ 75% | Immediate consultation |

---

## 🗺️ Roadmap

- [x] FastAPI backend with MLflow integration
- [x] Evidently AI drift detection
- [x] Glassmorphism React dashboard
- [x] Cross-validation & ROC-AUC logging
- [x] Feature importance tracking
- [x] Risk level + recommendation in predictions
- [x] Auto-refresh monitoring (60s interval)
- [x] Docker Compose setup
- [ ] Real-time WebSocket metrics streaming
- [ ] A/B testing endpoint traffic splitting
- [ ] Automated retraining pipeline trigger
- [ ] Alert webhook (Slack / PagerDuty)
- [ ] Kubernetes Helm chart
- [ ] Model explainability (SHAP values)

---

## 📝 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ by **Nithyanandachari R**

*MLOps Hub v2.0.0 · Production Ready*

[![GitHub](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github)](https://github.com/Nithyaviswak)

</div>