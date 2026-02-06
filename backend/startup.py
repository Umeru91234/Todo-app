#!/usr/bin/env python3
"""
Hugging Face Spaces entry point for the Todo API backend.

This script is designed to work with Hugging Face Spaces deployment.
It automatically reads the PORT environment variable and starts the server.
"""

import os
import sys
import subprocess
import uvicorn

def main():
    """Entry point for Hugging Face Spaces deployment."""
    # Read the port from environment variable, default to 7860 for Hugging Face Spaces
    port = int(os.environ.get("PORT", 7860))

    # Read host from environment variable
    host = os.environ.get("HOST", "0.0.0.0")

    print(f"Hugging Face Spaces: Starting server on {host}:{port}")

    # Start uvicorn server with the app
    uvicorn.run(
        "app.main:app",  # Import the app from the main module
        host=host,
        port=port,
        log_level="info",
        timeout_graceful_shutdown=30,  # Allow 30 seconds for graceful shutdown
        timeout_keep_alive=5,  # Keep alive timeout
        workers=1,  # Single worker suitable for Spaces
    )

if __name__ == "__main__":
    main()