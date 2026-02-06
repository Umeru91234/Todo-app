"""Hugging Face Spaces compatible FastAPI application launcher.

This file serves as the entry point for Hugging Face Spaces deployment.
It reads the PORT environment variable and handles the server startup appropriately.
"""

import os
import sys
import uvicorn
from app.main import app

def main():
    """
    Main entry point for Hugging Face Spaces deployment.

    Hugging Face Spaces automatically sets the PORT environment variable.
    This function reads it and starts the server accordingly.
    """
    # Get port from environment variable, default to 7860 for Hugging Face Spaces
    port = int(os.environ.get("PORT", 7860))

    # Get host from environment variable, default to 0.0.0.0 for external access
    host = os.environ.get("HOST", "0.0.0.0")

    print(f"Starting server on {host}:{port}")
    print(f"Uvicorn running on http://{host}:{port}")

    # Start the Uvicorn server
    uvicorn.run(
        "app.main:app",  # Import path to the FastAPI app
        host=host,
        port=port,
        reload=False,  # Disable reload in production
        log_level="info",
        # Use workers for production if needed, but not necessary for Hugging Face Spaces
        workers=1
    )

if __name__ == "__main__":
    main()