// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title LearnToken
 * @dev Non-transferable credits consumed when booking learning sessions
 * 1:1 conversion with SKILL tokens
 */
contract LearnToken is ERC20, Ownable {
    // Authorized converters (SessionEscrow contract)
    mapping(address => bool) public authorizedConverters;
    
    // Track conversion history
    mapping(address => uint256) public totalConverted;
    mapping(address => uint256) public totalConsumed;
    
    event CreditsConverted(address indexed user, uint256 amount);
    event CreditsConsumed(address indexed user, uint256 amount);
    event ConverterAuthorized(address indexed converter, bool status);

    constructor() ERC20("SkillForge Learn Credits", "LEARN") Ownable(msg.sender) {
        // No initial supply - minted through conversion only
    }

    /**
     * @dev Authorize contracts to convert/consume tokens
     */
    function setAuthorizedConverter(address converter, bool status) external onlyOwner {
        authorizedConverters[converter] = status;
        emit ConverterAuthorized(converter, status);
    }

    /**
     * @dev Convert SKILL to LEARN (1:1 ratio)
     * Called by SessionEscrow when user books a session
     */
    function convertFromSkill(address user, uint256 amount) external {
        require(authorizedConverters[msg.sender], "Not authorized to convert");
        
        _mint(user, amount);
        totalConverted[user] += amount;
        
        emit CreditsConverted(user, amount);
    }

    /**
     * @dev Consume LEARN credits for session booking
     * Called by SessionEscrow when session is confirmed
     */
    function consumeCredits(address user, uint256 amount) external {
        require(authorizedConverters[msg.sender], "Not authorized to consume");
        require(balanceOf(user) >= amount, "Insufficient LEARN credits");
        
        _burn(user, amount);
        totalConsumed[user] += amount;
        
        emit CreditsConsumed(user, amount);
    }

    /**
     * @dev Override transfer to make token non-transferable
     */
    function transfer(address, uint256) public pure override returns (bool) {
        revert("LEARN tokens are non-transferable");
    }

    /**
     * @dev Override transferFrom to make token non-transferable
     */
    function transferFrom(address, address, uint256) public pure override returns (bool) {
        revert("LEARN tokens are non-transferable");
    }

    /**
     * @dev Get user statistics
     */
    function getUserStats(address user) external view returns (
        uint256 balance,
        uint256 converted,
        uint256 consumed
    ) {
        return (
            balanceOf(user),
            totalConverted[user],
            totalConsumed[user]
        );
    }
}
