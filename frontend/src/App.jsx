import { useEffect, useState } from "react";
import { ethers } from "ethers";
import "./App.css";

const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

function App() {
  const [account, setAccount] = useState(null);
  const [price, setPrice] = useState("0");
  const [balance, setBalance] = useState("0");

  async function connectWallet() {
    if (!window.ethereum) return alert("Install MetaMask");

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    });

    setAccount(accounts[0]);
  }

  async function getData() {
    if (!window.ethereum) return;

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(
      contractAddress,
      [
        "function getLatestPrice() view returns (uint256)",
        "function balances(address) view returns (uint256)",
        "function deposit() payable"
      ],
      signer
    );

    const ethPrice = await contract.getLatestPrice();
    setPrice(ethPrice.toString());

    if (account) {
      const bal = await contract.balances(account);
      setBalance(ethers.formatEther(bal));
    }
  }

  async function deposit() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(
      contractAddress,
      [
        "function deposit() payable"
      ],
      signer
    );

    const tx = await contract.deposit({
      value: ethers.parseEther("0.1"),
    });

    await tx.wait();
    getData();
  }

  useEffect(() => {
    getData();
  }, [account]);

  return (
    <div className="container">
      <h1>🛡 SentinelVault</h1>

      {!account ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <p>Connected: {account}</p>
      )}

      <div className="card">
        <p>ETH Price: {price}</p>
        <p>Your Vault Balance: {balance} ETH</p>
      </div>

      <button onClick={deposit}>Deposit 0.1 ETH</button>

      <button onClick={getData}>Refresh Data</button>
    </div>
  );
}

export default App;
