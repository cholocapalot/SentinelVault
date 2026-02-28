const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with:", deployer.address);

  // Deploy Mock Price Feed (ETH = $2000)
  const MockV3Aggregator = await ethers.getContractFactory("MockV3Aggregator");
  const mock = await MockV3Aggregator.deploy(8, 2000 * 10 ** 8);
  await mock.waitForDeployment();

  console.log("Mock Price Feed deployed to:", await mock.getAddress());

  // Deploy SentinelVault using mock address
  const SentinelVault = await ethers.getContractFactory("SentinelVault");
  const vault = await SentinelVault.deploy(await mock.getAddress());
  await vault.waitForDeployment();

  console.log("SentinelVault deployed to:", await vault.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
