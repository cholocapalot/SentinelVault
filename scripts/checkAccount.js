require("dotenv").config();
const { ethers } = require("hardhat");

async function main() {
  const wallet = new ethers.Wallet(process.env.PRIVATE_KEY);
  console.log("Your Sepolia wallet address is:", wallet.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
