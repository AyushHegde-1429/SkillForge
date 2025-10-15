# ⚡ SkillForge - 5-Minute Quick Start

## 🎯 Get Running in 5 Commands

```bash
# 1. Install dependencies (2 min)
npm install

# 2. Start blockchain - KEEP THIS RUNNING (new terminal)
npm run node

# 3. Deploy contracts (30 sec - new terminal)
npm run deploy

# 4. Start frontend (30 sec)
npm run dev

# 5. Open browser
# http://localhost:3000
```

## 🦊 MetaMask Setup (30 seconds)

### Add Local Network
1. Open MetaMask → Networks → Add Network Manually
2. Fill in:
   - **Network Name:** Hardhat Local
   - **RPC URL:** `http://127.0.0.1:8545`
   - **Chain ID:** `1337`
   - **Currency:** ETH
3. Click Save

### Import Test Account
1. MetaMask → Import Account
2. Paste private key:
   ```
   0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
   ```
3. You now have 10,000 ETH + SKILL tokens!

## ✅ That's It!

Visit http://localhost:3000 and click "Connect Wallet"

---

## 🎬 Demo Flow (5 minutes)

1. **Landing Page** - Scroll through features
2. **Connect Wallet** - Top right button
3. **Explore** - Browse skills, filter by category
4. **Dashboard** - View tokens, stats, sessions
5. **Show MetaMask** - Display transactions

---

## 🚨 Troubleshooting

### "Cannot connect"
```bash
# Restart everything
npm run node     # Terminal 1
npm run deploy   # Terminal 2
npm run dev      # Terminal 3
```

### "Nonce too high"
MetaMask → Settings → Advanced → Clear activity data

### Need Help?
- See **SETUP.md** for detailed guide
- See **HACKATHON.md** for demo tips

---

**🎉 You're ready to demo! Good luck!**
