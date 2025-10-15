// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ForgeToken
 * @dev Governance token for platform decisions and dispute resolution
 * Staked by contributors to vote on curriculum standards, disputes, and upgrades
 */
contract ForgeToken is ERC20, ERC20Votes, Ownable {
    // Staking mechanism
    mapping(address => uint256) public stakedBalance;
    mapping(address => uint256) public stakingTimestamp;
    
    // Voting power multipliers based on stake duration
    uint256 public constant VOTING_MULTIPLIER_6M = 125; // 1.25x after 6 months
    uint256 public constant VOTING_MULTIPLIER_1Y = 150; // 1.5x after 1 year
    uint256 public constant VOTING_MULTIPLIER_2Y = 200; // 2x after 2 years
    
    // Rewards for staking
    uint256 public stakingRewardRate = 5; // 5% APY
    
    event TokensStaked(address indexed user, uint256 amount);
    event TokensUnstaked(address indexed user, uint256 amount);
    event RewardsClaimned(address indexed user, uint256 amount);

    constructor() 
        ERC20("SkillForge Governance Token", "FORGE")
        ERC20Permit("SkillForge Governance Token")
        Ownable(msg.sender)
    {
        // Mint initial supply for distribution
        _mint(msg.sender, 10_000_000 * 10**18); // 10M FORGE
    }

    /**
     * @dev Stake tokens to increase voting power
     */
    function stake(uint256 amount) external {
        require(amount > 0, "Cannot stake 0");
        require(balanceOf(msg.sender) >= amount, "Insufficient balance");
        
        // Claim existing rewards before staking more
        if (stakedBalance[msg.sender] > 0) {
            _claimRewards(msg.sender);
        }
        
        _transfer(msg.sender, address(this), amount);
        stakedBalance[msg.sender] += amount;
        stakingTimestamp[msg.sender] = block.timestamp;
        
        // Delegate voting power to self
        _delegate(msg.sender, msg.sender);
        
        emit TokensStaked(msg.sender, amount);
    }

    /**
     * @dev Unstake tokens (with 7-day cooldown to prevent governance attacks)
     */
    function unstake(uint256 amount) external {
        require(stakedBalance[msg.sender] >= amount, "Insufficient staked balance");
        require(
            block.timestamp >= stakingTimestamp[msg.sender] + 7 days,
            "Cooldown period not met"
        );
        
        // Claim rewards
        _claimRewards(msg.sender);
        
        stakedBalance[msg.sender] -= amount;
        _transfer(address(this), msg.sender, amount);
        
        emit TokensUnstaked(msg.sender, amount);
    }

    /**
     * @dev Claim staking rewards
     */
    function claimRewards() external {
        _claimRewards(msg.sender);
    }

    /**
     * @dev Internal rewards calculation and distribution
     */
    function _claimRewards(address user) internal {
        uint256 staked = stakedBalance[user];
        if (staked == 0) return;
        
        uint256 stakingDuration = block.timestamp - stakingTimestamp[user];
        uint256 rewards = (staked * stakingRewardRate * stakingDuration) / (365 days * 100);
        
        if (rewards > 0) {
            _mint(user, rewards);
            stakingTimestamp[user] = block.timestamp;
            emit RewardsClaimned(user, rewards);
        }
    }

    /**
     * @dev Get effective voting power with time-based multiplier
     */
    function getVotingPower(address account) public view returns (uint256) {
        uint256 staked = stakedBalance[account];
        if (staked == 0) return 0;
        
        uint256 stakingDuration = block.timestamp - stakingTimestamp[account];
        uint256 multiplier = 100; // Default 1x
        
        if (stakingDuration >= 730 days) {
            multiplier = VOTING_MULTIPLIER_2Y;
        } else if (stakingDuration >= 365 days) {
            multiplier = VOTING_MULTIPLIER_1Y;
        } else if (stakingDuration >= 180 days) {
            multiplier = VOTING_MULTIPLIER_6M;
        }
        
        return (staked * multiplier) / 100;
    }

    /**
     * @dev Get pending rewards
     */
    function getPendingRewards(address user) external view returns (uint256) {
        uint256 staked = stakedBalance[user];
        if (staked == 0) return 0;
        
        uint256 stakingDuration = block.timestamp - stakingTimestamp[user];
        return (staked * stakingRewardRate * stakingDuration) / (365 days * 100);
    }

    /**
     * @dev Required override for ERC20Votes
     */
    function _update(address from, address to, uint256 value)
        internal
        override(ERC20, ERC20Votes)
    {
        super._update(from, to, value);
    }

    /**
     * @dev Required override for ERC20Votes
     */
    function nonces(address owner)
        public
        view
        override(ERC20Permit, Nonces)
        returns (uint256)
    {
        return super.nonces(owner);
    }
}
