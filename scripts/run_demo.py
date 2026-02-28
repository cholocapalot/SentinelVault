import requests
import json
from web3 import Web3

# ==== CONFIG ====
CRE_WORKFLOW_URL = "http://localhost:3000/execute_workflow"
VAULT_CONTRACT_ADDRESS = "0xYourVaultContractHere"
WEB3_PROVIDER = "http://127.0.0.1:8545"

# Demo financial data
demo_data = {
    "reserve_ratio": 0.2,  # below 0.25 triggers lock
    "total_assets": 1000000,
    "total_liabilities": 750000
}

# ==== WEB3 SETUP ====
w3 = Web3(Web3.HTTPProvider(WEB3_PROVIDER))
assert w3.isConnected(), "Web3 not connected!"

# ==== FUNCTION TO SIMULATE OFF-CHAIN DATA ====
def fetch_offchain_data():
    # In real-world, fetch from API
    return demo_data

# ==== FUNCTION TO CALL CRE WORKFLOW ====
def trigger_workflow(data):
    print(f"Triggering Sentinel Workflow with data: {data}")
    response = requests.post(CRE_WORKFLOW_URL, json=data)
    print("Workflow response:", response.json())

# ==== RUN DEMO ====
if __name__ == "__main__":
    data = fetch_offchain_data()
    trigger_workflow(data)
