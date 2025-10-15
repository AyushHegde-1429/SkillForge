# 🎓 SkillForge - Decentralized P2P Learning & Event Ecosystem

[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js-black)](https://nextjs.org/)
[![Powered by Hardhat](https://img.shields.io/badge/Powered%20by-Hardhat-yellow)](https://hardhat.org/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-blue)](https://soliditylang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

> **Revolutionizing education through blockchain-native P2P learning, verifiable credentials, and decentralized hackathon management.**

---

## 🌟 Overview

SkillForge is a comprehensive decentralized learning platform that combines:
- **P2P Learning Sessions** with crypto incentives
- **Soulbound NFT Credentials** for verified skills
- **Tri-Token Economy** (SKILL/LEARN/FORGE)
- **Decentralized Event Management** for hackathons
- **AI-Powered Matchmaking** for learners and teachers
- **Smart Contract Escrow** for secure payments

## 🎯 Key Features

### For Learners
- 🔍 **Discover** expert teachers across 150+ skill categories
- 💎 **Earn** NFT credentials for completed sessions
- 🤝 **Connect** with peers via AI matchmaking
- 🏆 **Participate** in decentralized hackathons

### For Teachers
- 💰 **Earn** SKILL tokens (10 tokens/hour + bonuses)
- 📈 **Build** verifiable on-chain teaching reputation
- 🎓 **Mentor** and get 1.5x multipliers
- 🔥 **Streak** bonuses every 7 days

### For Event Organizers
- 🎪 **Host** decentralized hackathons
- 🎯 **Set** skill requirements via NFTs
- 💸 **Incentivize** pre-event bootcamps
- 📊 **Track** milestone-based achievements

---

## 🏗️ Architecture

### Smart Contracts (Solidity 0.8.20)

```
contracts/
├── SkillToken.sol          # Primary utility token (SKILL)
├── LearnToken.sol          # Non-transferable learning credits
├── ForgeToken.sol          # Governance token with staking
├── SkillCredential.sol     # Soulbound NFT credentials
└── SessionEscrow.sol       # Session booking & payment logic
```

### Frontend (Next.js 14 + React 18)

```
app/
├── page.js                 # Landing page
├── dashboard/              # User dashboard
├── explore/                # Skill marketplace
├── events/                 # Hackathon listings
└── credentials/            # NFT portfolio

components/
├── Navbar.js               # Navigation with wallet connect
├── dashboard/              # Dashboard widgets
├── explore/                # Marketplace components
└── shared/                 # Reusable components
```

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- MetaMask or compatible Web3 wallet
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/skillforge-platform.git
cd skillforge-platform
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

4. **Start local blockchain**
```bash
npm run node
# Keep this terminal running
```

5. **Deploy smart contracts** (in a new terminal)
```bash
npm run deploy
# This will:
# - Deploy all contracts
# - Set up permissions
# - Generate .env.local with addresses
```

6. **Start the development server**
```bash
npm run dev
```

7. **Open your browser**
```
http://localhost:3000
```

---

## 🔧 Development Commands

```bash
# Smart Contracts
npm run compile          # Compile Solidity contracts
npm run test             # Run contract tests
npm run deploy           # Deploy to local network
npm run node             # Start Hardhat local node

# Frontend
npm run dev              # Start Next.js dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
```

---

## 📝 Smart Contract Details

### SkillToken (SKILL)
- **Type:** ERC-20
- **Supply:** 1,000,000 initial (mintable)
- **Earning Rate:** 10 SKILL/hour teaching
- **Multipliers:**
  - Mentoring: 1.5x
  - 7-day streak: 1.5x bonus
- **Functions:**
  - `mintForTeaching()` - Reward teachers
  - `mintForEvent()` - Event participation rewards
  - `burnFrom()` - Spend on sessions

### LearnToken (LEARN)
- **Type:** ERC-20 (Non-transferable)
- **Conversion:** 1:1 from SKILL
- **Usage:** Booking learning sessions
- **Soulbound:** Cannot be transferred
- **Functions:**
  - `convertFromSkill()` - Convert SKILL to LEARN
  - `consumeCredits()` - Use for bookings

### ForgeToken (FORGE)
- **Type:** ERC-20 + ERC20Votes
- **Supply:** 10,000,000
- **Staking APY:** 5%
- **Voting Power:**
  - 6 months: 1.25x
  - 1 year: 1.5x
  - 2 years: 2x
- **Functions:**
  - `stake()` - Stake for voting power
  - `unstake()` - Withdraw (7-day cooldown)
  - `claimRewards()` - Claim staking rewards

### SkillCredential (NFT)
- **Type:** ERC-721 (Soulbound)
- **Properties:**
  - Skill name & category
  - Proficiency level (1-5)
  - Teacher & learner addresses
  - Session duration
  - Reputation score (time-decayed)
  - Peer attestations (IPFS)
- **Features:**
  - Non-transferable by default
  - Composable skill graph
  - Reputation decay over 365 days

### SessionEscrow
- **Purpose:** Session booking & payment management
- **States:** Pending → Active → Completed/Cancelled/Disputed
- **Platform Fee:** 5% (configurable)
- **Features:**
  - Atomic SKILL/LEARN swaps
  - Cancellation policies (24h full refund)
  - Dispute resolution mechanism
  - Automatic credential minting

---

## 💰 Token Economics

### Tri-Token Flow

```
Teacher teaches → Earns SKILL
Learner converts SKILL → LEARN
Learner books session → Spends LEARN
Session completed → Teacher paid, NFT minted
Platform contributors → Stake FORGE → Governance power
```

### Earning Scenarios

| Activity | Base Reward | Multiplier | Total |
|----------|-------------|------------|-------|
| 1h Teaching | 10 SKILL | 1x | 10 SKILL |
| 1h Mentoring | 10 SKILL | 1.5x | 15 SKILL |
| 7-day Streak | Bonus | 1.5x | +15 SKILL |
| Event Win | Variable | Event-based | Custom |

---

## 🎨 UI/UX Features

### Design System
- **Colors:** Purple/Blue gradient theme
- **Typography:** Inter font family
- **Effects:**
  - Glassmorphism backgrounds
  - Smooth hover animations
  - Neon glow buttons
  - Responsive grid layouts

### Key Pages

1. **Landing** - Hero, features, token economy, CTA
2. **Explore** - Skill marketplace with filters
3. **Dashboard** - Token balances, sessions, stats
4. **Events** - Hackathon listings (coming soon)
5. **Credentials** - NFT portfolio (coming soon)

---

## 🔐 Security Features

- ✅ ReentrancyGuard on all state-changing functions
- ✅ Access control with Ownable
- ✅ Rate limiting on minting
- ✅ Time-locked unstaking (7 days)
- ✅ Multi-signature dispute resolution
- ✅ Emergency pause mechanism (planned)

---

## 🧪 Testing

```bash
# Run all tests
npx hardhat test

# Run specific test file
npx hardhat test test/SkillToken.test.js

# Run with coverage
npx hardhat coverage

# Run with gas reporting
REPORT_GAS=true npx hardhat test
```

---

## 🚢 Deployment

### Local Deployment (Hardhat)
```bash
npm run node           # Terminal 1
npm run deploy         # Terminal 2
```

### Testnet Deployment (Polygon Mumbai)
```bash
# Update hardhat.config.js with your RPC URL and private key
npx hardhat run scripts/deploy.js --network polygon
```

### Mainnet Deployment
```bash
# ⚠️ Ensure thorough testing before mainnet deployment
npx hardhat run scripts/deploy.js --network polygon --confirm
```

---

## 📚 API Reference (Coming Soon)

Future endpoints for off-chain services:
- `/api/matchmaking` - AI-powered teacher-learner matching
- `/api/sessions` - Real-time session management
- `/api/ipfs` - Metadata and recording storage
- `/api/analytics` - Platform statistics

---

## 🛣️ Roadmap

### Phase 1: MVP (Current)
- ✅ Core smart contracts
- ✅ Token economics
- ✅ Session booking
- ✅ NFT credentials
- ✅ Basic frontend

### Phase 2: Enhancement (Q1 2025)
- [ ] Live video sessions (WebRTC)
- [ ] AI matchmaking algorithm
- [ ] Mobile app (React Native)
- [ ] Advanced analytics dashboard

### Phase 3: Events (Q2 2025)
- [ ] Hackathon protocol
- [ ] Team formation tools
- [ ] Milestone tracking
- [ ] Retroactive funding

### Phase 4: Scale (Q3 2025)
- [ ] Cross-chain credentials
- [ ] Layer 2 integration
- [ ] DAO governance
- [ ] Enterprise features

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Write tests for new features
- Follow Solidity style guide
- Use ESLint for JavaScript
- Document all public functions
- Keep gas costs optimized

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **OpenZeppelin** - Smart contract libraries
- **Hardhat** - Development environment
- **Next.js** - Frontend framework
- **RainbowKit** - Wallet connection UI
- **Framer Motion** - Animation library

---

## 📞 Contact & Community

- **Website:** https://skillforge.io
- **Twitter:** [@SkillForge](https://twitter.com/skillforge)
- **Discord:** [Join our community](https://discord.gg/skillforge)
- **GitHub:** [SkillForge](https://github.com/skillforge)
- **Email:** hello@skillforge.io

---

## ⚡ Quick Demo

1. **Connect Wallet** → Click "Connect Wallet" in navbar
2. **Get Test Tokens** → Faucet at `/faucet` (local only)
3. **Explore Skills** → Browse `/explore`
4. **Book Session** → Select skill, schedule time
5. **Complete Session** → Mint NFT credential
6. **View Dashboard** → See stats, tokens, credentials

---

## 🎬 Demo Video

[Watch Demo](https://youtube.com/demo) | [View Slides](https://slides.com/demo)

---

**Built with ❤️ for the hackathon by the SkillForge team**

*Making education accessible, verifiable, and rewarding for everyone.*
