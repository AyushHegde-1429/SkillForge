// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SkillToken
 * @dev Primary utility token earned through teaching, mentoring, and content creation
 */
contract SkillToken is ERC20, Ownable {
    // Emission rates (tokens per hour of teaching)
    uint256 public constant BASE_TEACHING_RATE = 10 * 10**18; // 10 SKILL per hour
    uint256 public constant MENTORING_MULTIPLIER = 150; // 1.5x for mentoring (150/100)
    uint256 public constant STREAK_MULTIPLIER = 150; // 1.5x for 7-day streaks
    
    // Streak tracking
    mapping(address => uint256) public lastTeachingTimestamp;
    mapping(address => uint256) public teachingStreak;
    
    // Role-based minting permissions
    mapping(address => bool) public authorizedMinters;
    
    // Statistics
    mapping(address => uint256) public totalEarned;
    mapping(address => uint256) public totalSpent;
    
    event TokensEarned(address indexed user, uint256 amount, string reason);
    event TokensSpent(address indexed user, uint256 amount, string reason);
    event StreakUpdated(address indexed user, uint256 newStreak);
    event MinterAuthorized(address indexed minter, bool status);

    constructor() ERC20("SkillForge Skill Token", "SKILL") Ownable(msg.sender) {
        // Mint initial supply to deployer for bootstrapping
        _mint(msg.sender, 1_000_000 * 10**18); // 1M SKILL
    }

    /**
     * @dev Authorize contracts to mint tokens (SessionEscrow, EventFactory, etc.)
     */
    function setAuthorizedMinter(address minter, bool status) external onlyOwner {
        authorizedMinters[minter] = status;
        emit MinterAuthorized(minter, status);
    }

    /**
     * @dev Mint tokens for teaching sessions
     */
    function mintForTeaching(
        address teacher,
        uint256 durationMinutes,
        bool isMentoring
    ) external returns (uint256) {
        require(authorizedMinters[msg.sender], "Not authorized to mint");
        
        // Calculate base amount
        uint256 baseAmount = (BASE_TEACHING_RATE * durationMinutes) / 60;
        
        // Apply mentoring multiplier
        if (isMentoring) {
            baseAmount = (baseAmount * MENTORING_MULTIPLIER) / 100;
        }
        
        // Check and update streak
        uint256 streakBonus = _updateStreak(teacher);
        uint256 finalAmount = baseAmount + streakBonus;
        
        _mint(teacher, finalAmount);
        totalEarned[teacher] += finalAmount;
        
        emit TokensEarned(teacher, finalAmount, isMentoring ? "mentoring" : "teaching");
        
        return finalAmount;
    }

    /**
     * @dev Mint tokens for event participation/winning
     */
    function mintForEvent(
        address participant,
        uint256 amount,
        string calldata reason
    ) external {
        require(authorizedMinters[msg.sender], "Not authorized to mint");
        
        _mint(participant, amount);
        totalEarned[participant] += amount;
        
        emit TokensEarned(participant, amount, reason);
    }

    /**
     * @dev Burn tokens when spending (called by authorized contracts)
     */
    function burnFrom(address account, uint256 amount) external {
        require(authorizedMinters[msg.sender], "Not authorized to burn");
        
        _burn(account, amount);
        totalSpent[account] += amount;
        
        emit TokensSpent(account, amount, "session_booking");
    }

    /**
     * @dev Internal function to update teaching streak
     */
    function _updateStreak(address teacher) internal returns (uint256 bonus) {
        uint256 lastTimestamp = lastTeachingTimestamp[teacher];
        uint256 currentStreak = teachingStreak[teacher];
        
        // Check if within 24 hours of last session
        if (block.timestamp - lastTimestamp <= 24 hours && lastTimestamp != 0) {
            currentStreak += 1;
        } else if (block.timestamp - lastTimestamp > 48 hours) {
            // Reset streak if more than 48 hours
            currentStreak = 1;
        }
        
        teachingStreak[teacher] = currentStreak;
        lastTeachingTimestamp[teacher] = block.timestamp;
        
        // Apply streak bonus (every 7 days)
        if (currentStreak >= 7 && currentStreak % 7 == 0) {
            bonus = (BASE_TEACHING_RATE * STREAK_MULTIPLIER) / 100;
            emit StreakUpdated(teacher, currentStreak);
        }
        
        return bonus;
    }

    /**
     * @dev Get user statistics
     */
    function getUserStats(address user) external view returns (
        uint256 balance,
        uint256 earned,
        uint256 spent,
        uint256 streak,
        uint256 lastTeaching
    ) {
        return (
            balanceOf(user),
            totalEarned[user],
            totalSpent[user],
            teachingStreak[user],
            lastTeachingTimestamp[user]
        );
    }
}
