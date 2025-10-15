# 🚀 SkillForge - Complete Setup Guide

This guide will walk you through setting up SkillForge from scratch on your local machine.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher) - [Download](https://nodejs.org/)
- **npm** (v9.0.0 or higher) or **yarn** (v1.22.0 or higher)
- **Git** - [Download](https://git-scm.com/)
- **MetaMask** browser extension - [Install](https://metamask.io/)

### Verify Installation

```bash
node --version    # Should be v18+
npm --version     # Should be v9+
git --version     # Should be v2+
```

---

## 🛠️ Step-by-Step Setup

### Step 1: Clone the Repository

```bash
# Clone from your repository
git clone https://github.com/yourusername/skillforge-platform.git

# Navigate to project directory
cd skillforge-platform

# Verify you're in the right place
ls -la
# You should see: package.json, contracts/, app/, etc.
```

### Step 2: Install Dependencies

```bash
# Install all dependencies (this may take 2-3 minutes)
npm install

# Or if using yarn
yarn install
```

**Expected Output:**
```
added 1247 packages in 2m
```

### Step 3: Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env.local

# The .env.local file will be auto-populated after deployment
# You can leave it as is for now
```

### Step 4: Start Local Blockchain

Open a **new terminal window/tab** and run:

```bash
# Start Hardhat local node (keeps running)
npm run node
```

**Expected Output:**
```
Started HTTP and WebSocket JSON-RPC server at http://127.0.0.1:8545/

Accounts
========
Account #0: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266 (10000 ETH)
Account #1: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8 (10000 ETH)
...
```

**⚠️ Keep this terminal running!** The blockchain needs to stay active.

### Step 5: Deploy Smart Contracts

Open a **new terminal window/tab** (keep Step 4 running) and run:

```bash
# Deploy all contracts to local network
npm run deploy
```

**Expected Output:**
```
🚀 Starting SkillForge Platform Deployment...

Deploying contracts with account: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Account balance: 10000000000000000000000

============================================================

📝 Deploying SkillToken...
✅ SkillToken deployed to: 0x5FbDB2315678afecb367f032d93F642f64180aa3

📝 Deploying LearnToken...
✅ LearnToken deployed to: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512

... (more deployments)

🎉 DEPLOYMENT COMPLETE!

Contract Addresses:
==================
SkillToken: 0x5FbDB2315678afecb367f032d93F642f64180aa3
LearnToken: 0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512
...

✅ Contract addresses saved to deployed-addresses.json
✅ Environment variables saved to .env.local
```

### Step 6: Configure MetaMask

#### 6.1 Add Local Network

1. Open MetaMask
2. Click network dropdown (top right)
3. Click "Add Network" → "Add Network Manually"
4. Fill in:
   - **Network Name:** Hardhat Local
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency Symbol:** ETH
5. Click "Save"

#### 6.2 Import Test Account

1. In MetaMask, click account icon → "Import Account"
2. Paste this private key (from Hardhat Account #0):
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
3. Click "Import"

**⚠️ WARNING:** Never use this private key on mainnet or with real funds!

### Step 7: Start Frontend

In the same terminal from Step 5 (or a new one):

```bash
# Start Next.js development server
npm run dev
```

**Expected Output:**
```
  ▲ Next.js 14.0.4
  - Local:        http://localhost:3000
  - Environments: .env.local

 ✓ Ready in 2.3s
```

### Step 8: Access the Application

1. Open your browser to: **http://localhost:3000**
2. You should see the SkillForge landing page
3. Click "Connect Wallet" in the navbar
4. Select MetaMask
5. Select "Hardhat Local" network
6. Approve the connection

**🎉 Success!** You're now running SkillForge locally.

---

## 🧪 Testing the Platform

### Test User Flow

1. **Connect Wallet** (if not already connected)
2. **Get Test Tokens:**
   - Your imported account already has 10,000 ETH
   - SKILL tokens were distributed during deployment
   
3. **Explore Skills:**
   - Navigate to "Explore" in the navbar
   - Browse available learning sessions
   
4. **Visit Dashboard:**
   - Click "Dashboard" to see your stats
   - View token balances, sessions, and credentials

### Interacting with Smart Contracts

Open browser console (F12) and try:

```javascript
// Check SKILL token balance
const skillAddress = "YOUR_SKILL_TOKEN_ADDRESS" // from deployment
const provider = new ethers.providers.Web3Provider(window.ethereum)
const skillContract = new ethers.Contract(
  skillAddress,
  ["function balanceOf(address) view returns (uint256)"],
  provider
)
const balance = await skillContract.balanceOf(YOUR_ADDRESS)
console.log("Balance:", ethers.utils.formatEther(balance))
```

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Network connection error"
- Ensure Hardhat node is running (Step 4)
- Check that RPC URL is `http://127.0.0.1:8545`
- Restart the Hardhat node

### Issue: "Nonce too high" in MetaMask
1. Open MetaMask
2. Settings → Advanced
3. Click "Clear activity tab data"
4. Refresh the page

### Issue: "Contract not deployed"
- Re-run: `npm run deploy`
- Check that `.env.local` has contract addresses
- Restart Next.js dev server

### Issue: Port 3000 already in use
```bash
# Kill the process on port 3000
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

### Issue: MetaMask not connecting
1. Ensure you're on "Hardhat Local" network
2. Try disconnecting and reconnecting
3. Refresh the page
4. Check browser console for errors

---

## 📁 Project Structure

```
skillforge-platform/
├── contracts/              # Solidity smart contracts
│   ├── SkillToken.sol
│   ├── LearnToken.sol
│   ├── ForgeToken.sol
│   ├── SkillCredential.sol
│   └── SessionEscrow.sol
├── scripts/                # Deployment scripts
│   └── deploy.js
├── app/                    # Next.js app directory
│   ├── page.js            # Landing page
│   ├── dashboard/         # Dashboard page
│   ├── explore/           # Explore page
│   └── layout.js          # Root layout
├── components/            # React components
│   ├── Navbar.js
│   ├── Footer.js
│   ├── dashboard/
│   └── explore/
├── public/                # Static assets
├── hardhat.config.js      # Hardhat configuration
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS config
├── package.json           # Dependencies
├── .env.local            # Environment variables (auto-generated)
└── README.md             # Main documentation
```

---

## 🔄 Development Workflow

### Making Changes

1. **Smart Contract Changes:**
   ```bash
   # Edit contracts in contracts/
   npm run compile
   npm run deploy  # Redeploy
   # Restart Next.js server
   ```

2. **Frontend Changes:**
   - Edit files in `app/` or `components/`
   - Changes auto-reload (Hot Module Replacement)

3. **Testing Contracts:**
   ```bash
   npm run test
   ```

### Reset Everything

```bash
# Stop all running processes (Hardhat node, dev server)
# Then:
rm -rf artifacts cache .env.local deployed-addresses.json
npm run node  # New terminal
npm run deploy  # New terminal
npm run dev
```

---

## 📦 Building for Production

```bash
# Build optimized production bundle
npm run build

# Start production server
npm start
```

---

## 🎯 Next Steps

After successful setup:

1. ✅ Explore the codebase
2. ✅ Read smart contract documentation
3. ✅ Customize the UI
4. ✅ Add new features
5. ✅ Prepare your hackathon demo

---

## 📞 Need Help?

- **Documentation:** See README.md
- **Issues:** Check troubleshooting section above
- **Community:** Join Discord (link in README)

---

## ✅ Setup Checklist

- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] Hardhat node running
- [ ] Contracts deployed
- [ ] MetaMask configured
- [ ] Test account imported
- [ ] Frontend running
- [ ] Wallet connected
- [ ] Test transaction successful

---

**🎉 You're all set! Start building your hackathon project!**
