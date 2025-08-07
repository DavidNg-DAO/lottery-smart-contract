const { ethers } = require("hardhat");

async function main() {
  const Lottery = await ethers.getContractFactory("Lottery");
  const lottery = await Lottery.deploy(); // deploy contract

  await lottery.waitForDeployment(); // ensure deployment is complete

  console.log(`Lottery deployed to: ${lottery.target}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
