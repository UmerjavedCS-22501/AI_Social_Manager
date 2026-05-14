import requests
import json
import time

BASE_URL = "http://localhost:8000/api/v1"

def test_health():
    print("\n[1] Testing Health Check...")
    try:
        response = requests.get(f"http://localhost:8000/health")
        print(f"Status: {response.status_code}")
        print(f"Response: {response.json()}")
    except Exception as e:
        print(f"Error: {e}")

def test_registration():
    print("\n[2] Testing User Registration...")
    payload = {
        "email": f"testuser_{int(time.time())}@example.com",
        "password": "SecurePassword123!",
        "name": "Test Business User",
        "phone": "+923001234567"
    }
    response = requests.post(f"{BASE_URL}/auth/register", json=payload)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
    return payload["email"], payload["password"]

def test_login(email, password):
    print("\n[3] Testing User Login...")
    payload = {
        "username": email,
        "password": password
    }
    # OAuth2PasswordRequestForm expects data as form-data
    response = requests.post(f"{BASE_URL}/auth/login", data=payload)
    print(f"Status: {response.status_code}")
    res_json = response.json()
    print(f"Response: {res_json}")
    if res_json.get("success"):
        return res_json["data"]["access_token"]
    return None

def test_get_me(token):
    print("\n[4] Testing /auth/me (Protected Route)...")
    headers = {"Authorization": f"Bearer {token}"}
    response = requests.get(f"{BASE_URL}/auth/me", headers=headers)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")

if __name__ == "__main__":
    print("=== AI Social Manager API Test Suite ===")
    test_health()
    email, password = test_registration()
    token = test_login(email, password)
    if token:
        test_get_me(token)
    print("\n=== Tests Completed ===")
