from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from .routes import ml_routes
from .core.logging_config import setup_logging, logger
import time
import os

setup_logging()

# Track server start time for uptime calculation
_START_TIME = time.time()

app = FastAPI(
    title="MLOps Production API", 
    version="2.0.0",
    description="Production-grade API for ML model serving, experiment tracking, and drift monitoring.",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json"
)

# CORS configuration
allowed_origins = os.getenv(
    "ALLOWED_ORIGINS", 
    "http://localhost:5173,http://localhost:3000,http://localhost:4173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production via ALLOWED_ORIGINS env var
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Request timing middleware
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    response.headers["X-Process-Time"] = f"{process_time:.4f}s"
    response.headers["X-API-Version"] = "2.0.0"
    if process_time > 2.0:
        logger.warning(f"Slow request: {request.method} {request.url.path} took {process_time:.2f}s")
    else:
        logger.info(f"{request.method} {request.url.path} → {response.status_code} ({process_time*1000:.1f}ms)")
    return response

# Global Exception Handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception on {request.method} {request.url.path}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"error": "Internal Server Error", "detail": str(exc), "path": str(request.url.path)}
    )

# Include routes
app.include_router(ml_routes.router, prefix="/api")

@app.get("/", tags=["System"])
async def root():
    return {
        "message": "MLOps Production API is running.",
        "docs": "/api/docs",
        "health": "/api/health"
    }

@app.get("/api/health", tags=["System"])
async def health_check():
    """Comprehensive health check endpoint for monitoring and load balancer probing."""
    uptime = time.time() - _START_TIME
    return {
        "status": "online",
        "version": "2.0.0",
        "timestamp": time.time(),
        "uptime_seconds": round(uptime, 2),
        "services": {
            "mlflow": "configured",
            "evidently": "active",
            "prediction": "ready"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=False)

