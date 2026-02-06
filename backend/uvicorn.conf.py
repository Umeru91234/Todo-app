"""Uvicorn configuration for Hugging Face Spaces deployment.

This configuration ensures the server handles Hugging Face Spaces lifecycle properly,
including graceful startup and shutdown procedures.
"""

import os

# Get the port from environment variable (Hugging Face Spaces sets this automatically)
port = int(os.getenv("PORT", 7860))
host = os.getenv("HOST", "0.0.0.0")

# Configuration for Hugging Face Spaces
bind = f"{host}:{port}"
workers = 1  # Single worker for Hugging Face Spaces
worker_class = "uvicorn.workers.UvicornWorker"
timeout = 120  # Timeout for requests
keepalive = 5  # Keep-alive timeout
max_requests = 1000  # Restart worker after this many requests
max_requests_jitter = 100  # Add jitter to max_requests

# Logging
accesslog = "-"  # Log to stdout
errorlog = "-"   # Log to stderr
loglevel = "info"

# Prevent hanging workers
graceful_timeout = 30