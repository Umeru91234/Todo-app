"""
Test the API endpoints by simulating HTTP requests using httpx.
"""

import asyncio
import httpx
import json
from datetime import datetime
from passlib.context import CryptContext


async def test_api_endpoints_http():
    """Test API endpoints via HTTP requests."""
    print("Testing API endpoints via HTTP requests...")

    base_url = "http://localhost:8000"

    # Initialize password context
    pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

    def get_password_hash(password: str) -> str:
        """Hash a password."""
        return pwd_context.hash(password)

    def verify_password(plain_password: str, hashed_password: str) -> bool:
        """Verify a plain password against a hashed password."""
        return pwd_context.verify(plain_password, hashed_password)

    async with httpx.AsyncClient(base_url=base_url) as client:
        try:
            # Test health endpoint
            print("\n1. Testing health endpoint...")
            response = await client.get("/health")
            if response.status_code == 200:
                health_data = response.json()
                print(f"[OK] Health check passed: {health_data}")
            else:
                print(f"[ERROR] Health check failed: {response.status_code}")
                return

            # Create a test user
            print("\n2. Testing user registration...")
            test_email = f"apitest_{int(datetime.now().timestamp())}@example.com"
            user_data = {
                "email": test_email,
                "name": "API Test User",
                "password": "securepassword123"
            }

            response = await client.post("/api/auth/sign-up/email", json=user_data)
            if response.status_code == 200:
                user_response = response.json()
                user_id = user_response["id"]
                print(f"[OK] User created: {user_response['email']} (ID: {user_id})")
            else:
                print(f"[ERROR] User creation failed: {response.status_code}, {response.text}")
                return

            # Test user login
            print("\n3. Testing user login...")
            login_data = {
                "email": test_email,
                "password": "securepassword123"
            }

            response = await client.post("/api/auth/sign-in/email", json=login_data)
            if response.status_code == 200:
                login_response = response.json()
                access_token = login_response["access_token"]
                print(f"[OK] Login successful, received token")
            else:
                print(f"[ERROR] Login failed: {response.status_code}, {response.text}")
                return

            # Test creating a task (authenticated)
            print("\n4. Testing task creation (authenticated)...")
            task_data = {
                "title": "API Test Task",
                "description": "Task created via API endpoint test"
            }

            headers = {"Authorization": f"Bearer {access_token}"}
            response = await client.post("/api/tasks", json=task_data, headers=headers)
            if response.status_code == 201:
                task_response = response.json()
                task_id = task_response["id"]
                print(f"[OK] Task created: {task_response['title']} (ID: {task_id})")
            else:
                print(f"[ERROR] Task creation failed: {response.status_code}, {response.text}")
                return

            # Test getting the task (authenticated)
            print("\n5. Testing task retrieval (authenticated)...")
            response = await client.get(f"/api/tasks/{task_id}", headers=headers)
            if response.status_code == 200:
                task_data = response.json()
                print(f"[OK] Task retrieved: {task_data['title']}")
            else:
                print(f"[ERROR] Task retrieval failed: {response.status_code}, {response.text}")
                return

            # Test listing tasks (authenticated)
            print("\n6. Testing task listing (authenticated)...")
            response = await client.get("/api/tasks", headers=headers)
            if response.status_code == 200:
                tasks_list = response.json()
                print(f"[OK] Tasks listed: {tasks_list['count']} task(s) found")
            else:
                print(f"[ERROR] Task listing failed: {response.status_code}, {response.text}")
                return

            print("\n[SUCCESS] All API endpoints are working correctly!")
            print("[SUCCESS] Authentication flow working (signup/login)")
            print("[SUCCESS] Task CRUD operations working (create/retrieve/list)")
            print("[SUCCESS] JWT authentication working properly")

        except httpx.ConnectError:
            print("[ERROR] Cannot connect to API server. Is it running on http://localhost:8000?")
            print("Please make sure the server is started with: python -m uvicorn app.main:app --reload")

        except Exception as e:
            print(f"[ERROR] Error during API test: {str(e)}")
            import traceback
            traceback.print_exc()


if __name__ == "__main__":
    print("Starting API HTTP endpoint verification...")
    asyncio.run(test_api_endpoints_http())