const { ethers } = require("hardhat");

async function main() {
  const [signer] = await ethers.getSigners();

  const vaultAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

  const vault = await ethers.getContractAt("SentinelVault", vaultAddress);

  console.log("Using account:", signer.address);

  // Check price
  const price = await vault.getLatestPrice();
  console.log("ETH Price:", price.toString());

  // Deposit 0.1 ETH
  const tx = await vault.deposit({
    value: ethers.parseEther("0.1"),
  });

  await tx.wait();
  console.log("Deposited 0.1 ETH");

  const balance = await vault.balances(signer.address);
  console.log("Vault balance:", ethers.formatEther(balance), "ETH");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

