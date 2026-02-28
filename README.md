# 🛡 SentinelVault

SentinelVault is a decentralized vault system built for the Chainlink Hackathon.

It demonstrates secure smart contract design, oracle integration, and a modern Web3 frontend — fully running on a local Hardhat network.

---

## 🚀 What It Does

Users can:

- Connect wallet (MetaMask)
- View ETH price from a Chainlink-compatible oracle (Mock)
- Deposit ETH into the vault
- View their vault balance
- Refresh on-chain data
- Withdraw funds (if enabled in contract)

Everything runs locally for demonstration purposes.

---

## 🏗 Architecture

### 1. Smart Contracts
- `SentinelVault.sol`
- Handles deposits & balances
- Integrates with price feed
- Built using Solidity + Hardhat

### 2. Oracle
- MockV3Aggregator
- Simulates Chainlink Price Feed
- Used for local development

### 3. Frontend
- Built with Vite + React
- Uses ethers.js
- Clean, minimal UI
- Connects directly to deployed contract

### 4. Local Blockchain
- Hardhat network
- Used for testing and demo

---

## 🔄 System Flow

User → Connect Wallet →  
Frontend → Smart Contract →  
Oracle Price Feed →  
Vault Logic →  
Updated Balance

---

## ⚙ How To Run

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start Local Blockchain

```bash
npx hardhat node
```

### 3️⃣ Deploy Contracts

In another terminal:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

### 4️⃣ Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Open:

```
http://localhost:5173
```

---

## 🎥 Demo Steps

1. Connect Wallet
2. View ETH Price
3. Deposit 0.1 ETH
4. View Updated Vault Balance
5. Refresh Data

---

## 🧠 Why This Project Matters

SentinelVault demonstrates:

- Secure fund handling
- Oracle integration pattern
- Clean architecture
- Separation of concerns
- Production-style Web3 frontend
- Hackathon-ready structure

---

## 🛡 Built For

Chainlink Hackathon Submission

---

## 👨‍💻 Built With Focus

Designed, implemented, and finalized with disciplined execution.

