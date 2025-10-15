const hre = require("hardhat");

async function main() {
  console.log("🚀 Starting SkillForge Platform Deployment...\n");

  // Get deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());
  console.log("\n" + "=".repeat(60) + "\n");

  // Deploy SKILL Token
  console.log("📝 Deploying SkillToken...");
  const SkillToken = await hre.ethers.getContractFactory("SkillToken");
  const skillToken = await SkillToken.deploy();
  await skillToken.waitForDeployment();
  const skillTokenAddress = await skillToken.getAddress();
  console.log("✅ SkillToken deployed to:", skillTokenAddress);

  // Deploy LEARN Token
  console.log("\n📝 Deploying LearnToken...");
  const LearnToken = await hre.ethers.getContractFactory("LearnToken");
  const learnToken = await LearnToken.deploy();
  await learnToken.waitForDeployment();
  const learnTokenAddress = await learnToken.getAddress();
  console.log("✅ LearnToken deployed to:", learnTokenAddress);

  // Deploy FORGE Token
  console.log("\n📝 Deploying ForgeToken...");
  const ForgeToken = await hre.ethers.getContractFactory("ForgeToken");
  const forgeToken = await ForgeToken.deploy();
  await forgeToken.waitForDeployment();
  const forgeTokenAddress = await forgeToken.getAddress();
  console.log("✅ ForgeToken deployed to:", forgeTokenAddress);

  // Deploy SkillCredential NFT
  console.log("\n📝 Deploying SkillCredential...");
  const SkillCredential = await hre.ethers.getContractFactory("SkillCredential");
  const credentialNFT = await SkillCredential.deploy();
  await credentialNFT.waitForDeployment();
  const credentialAddress = await credentialNFT.getAddress();
  console.log("✅ SkillCredential deployed to:", credentialAddress);

  // Deploy SessionEscrow
  console.log("\n📝 Deploying SessionEscrow...");
  const treasury = deployer.address; // Use deployer as initial treasury
  const SessionEscrow = await hre.ethers.getContractFactory("SessionEscrow");
  const sessionEscrow = await SessionEscrow.deploy(
    skillTokenAddress,
    learnTokenAddress,
    credentialAddress,
    treasury
  );
  await sessionEscrow.waitForDeployment();
  const escrowAddress = await sessionEscrow.getAddress();
  console.log("✅ SessionEscrow deployed to:", escrowAddress);

  console.log("\n" + "=".repeat(60));
  console.log("⚙️  Setting up permissions and authorizations...\n");

  // Authorize SessionEscrow to mint SKILL tokens
  console.log("📝 Authorizing SessionEscrow as SKILL minter...");
  await skillToken.setAuthorizedMinter(escrowAddress, true);
  console.log("✅ SessionEscrow authorized");

  // Authorize SessionEscrow for LEARN token
  console.log("\n📝 Authorizing SessionEscrow for LEARN token...");
  await learnToken.setAuthorizedConverter(escrowAddress, true);
  console.log("✅ SessionEscrow authorized");

  // Authorize SessionEscrow to mint credentials
  console.log("\n📝 Authorizing SessionEscrow to mint credentials...");
  await credentialNFT.setAuthorizedMinter(escrowAddress, true);
  console.log("✅ SessionEscrow authorized");

  // Transfer initial SKILL tokens for platform operations
  console.log("\n📝 Transferring initial SKILL tokens to escrow...");
  const initialSkillAmount = hre.ethers.parseEther("100000"); // 100k SKILL
  await skillToken.transfer(escrowAddress, initialSkillAmount);
  console.log("✅ Transferred 100,000 SKILL to escrow");

  console.log("\n" + "=".repeat(60));
  console.log("🎉 DEPLOYMENT COMPLETE!\n");
  console.log("Contract Addresses:");
  console.log("==================");
  console.log("SkillToken:", skillTokenAddress);
  console.log("LearnToken:", learnTokenAddress);
  console.log("ForgeToken:", forgeTokenAddress);
  console.log("SkillCredential:", credentialAddress);
  console.log("SessionEscrow:", escrowAddress);
  console.log("\n" + "=".repeat(60));

  // Save addresses to file
  const fs = require('fs');
  const addresses = {
    skillToken: skillTokenAddress,
    learnToken: learnTokenAddress,
    forgeToken: forgeTokenAddress,
    credentialNFT: credentialAddress,
    sessionEscrow: escrowAddress,
    treasury: treasury,
    network: hre.network.name,
    deployer: deployer.address
  };

  fs.writeFileSync(
    'deployed-addresses.json',
    JSON.stringify(addresses, null, 2)
  );
  console.log("\n✅ Contract addresses saved to deployed-addresses.json");

  // Generate .env.local content
  const envContent = `# Auto-generated contract addresses
NEXT_PUBLIC_CHAIN_ID=1337
NEXT_PUBLIC_CONTRACT_SKILL_TOKEN=${skillTokenAddress}
NEXT_PUBLIC_CONTRACT_LEARN_TOKEN=${learnTokenAddress}
NEXT_PUBLIC_CONTRACT_FORGE_TOKEN=${forgeTokenAddress}
NEXT_PUBLIC_CONTRACT_SKILL_CREDENTIAL=${credentialAddress}
NEXT_PUBLIC_CONTRACT_SESSION_ESCROW=${escrowAddress}
NEXT_PUBLIC_TREASURY_ADDRESS=${treasury}
`;

  fs.writeFileSync('.env.local', envContent);
  console.log("✅ Environment variables saved to .env.local\n");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
