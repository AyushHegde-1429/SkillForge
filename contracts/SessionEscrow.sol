// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./SkillToken.sol";
import "./LearnToken.sol";
import "./SkillCredential.sol";

/**
 * @title SessionEscrow
 * @dev Manages session bookings, payments, and credential minting
 * Atomic swap between SKILL and LEARN tokens
 */
contract SessionEscrow is Ownable, ReentrancyGuard {
    SkillToken public skillToken;
    LearnToken public learnToken;
    SkillCredential public credentialNFT;
    
    // Session states
    enum SessionState { Pending, Active, Completed, Cancelled, Disputed }
    
    // Session structure
    struct Session {
        uint256 sessionId;
        address teacher;
        address learner;
        string skillName;
        string skillCategory;
        uint256 priceInSkill;
        uint256 durationMinutes;
        uint256 scheduledTime;
        SessionState state;
        uint256 createdAt;
        uint256 completedAt;
        bool isMentoring;
        uint8 learnerRating; // 1-5
        uint8 teacherRating; // 1-5
    }
    
    mapping(uint256 => Session) public sessions;
    uint256 private _sessionIdCounter;
    
    // User session history
    mapping(address => uint256[]) public teacherSessions;
    mapping(address => uint256[]) public learnerSessions;
    
    // Platform fee (5% goes to treasury)
    uint256 public platformFeePercent = 5;
    address public treasury;
    
    // Dispute resolution
    mapping(uint256 => string) public disputes; // sessionId => IPFS hash of dispute details
    
    event SessionCreated(
        uint256 indexed sessionId,
        address indexed teacher,
        address indexed learner,
        string skillName,
        uint256 price
    );
    event SessionStarted(uint256 indexed sessionId, uint256 startTime);
    event SessionCompleted(
        uint256 indexed sessionId,
        uint256 credentialId,
        uint8 learnerRating,
        uint8 teacherRating
    );
    event SessionCancelled(uint256 indexed sessionId, address cancelledBy);
    event DisputeRaised(uint256 indexed sessionId, address raisedBy);

    constructor(
        address _skillToken,
        address _learnToken,
        address _credentialNFT,
        address _treasury
    ) Ownable(msg.sender) {
        skillToken = SkillToken(_skillToken);
        learnToken = LearnToken(_learnToken);
        credentialNFT = SkillCredential(_credentialNFT);
        treasury = _treasury;
    }

    /**
     * @dev Create a new learning session
     */
    function createSession(
        address teacher,
        string memory skillName,
        string memory skillCategory,
        uint256 priceInSkill,
        uint256 durationMinutes,
        uint256 scheduledTime,
        bool isMentoring
    ) external nonReentrant returns (uint256) {
        require(teacher != msg.sender, "Cannot book session with yourself");
        require(priceInSkill > 0, "Price must be greater than 0");
        require(durationMinutes >= 30, "Minimum 30 minutes session");
        require(scheduledTime > block.timestamp, "Invalid schedule time");
        
        // Check learner has enough SKILL tokens
        require(
            skillToken.balanceOf(msg.sender) >= priceInSkill,
            "Insufficient SKILL tokens"
        );
        
        uint256 sessionId = _sessionIdCounter++;
        
        sessions[sessionId] = Session({
            sessionId: sessionId,
            teacher: teacher,
            learner: msg.sender,
            skillName: skillName,
            skillCategory: skillCategory,
            priceInSkill: priceInSkill,
            durationMinutes: durationMinutes,
            scheduledTime: scheduledTime,
            state: SessionState.Pending,
            createdAt: block.timestamp,
            completedAt: 0,
            isMentoring: isMentoring,
            learnerRating: 0,
            teacherRating: 0
        });
        
        teacherSessions[teacher].push(sessionId);
        learnerSessions[msg.sender].push(sessionId);
        
        // Lock learner's SKILL tokens in escrow
        skillToken.transferFrom(msg.sender, address(this), priceInSkill);
        
        emit SessionCreated(sessionId, teacher, msg.sender, skillName, priceInSkill);
        
        return sessionId;
    }

    /**
     * @dev Start session (can be called by teacher or learner when both ready)
     */
    function startSession(uint256 sessionId) external {
        Session storage session = sessions[sessionId];
        require(
            msg.sender == session.teacher || msg.sender == session.learner,
            "Not authorized"
        );
        require(session.state == SessionState.Pending, "Invalid session state");
        
        session.state = SessionState.Active;
        
        emit SessionStarted(sessionId, block.timestamp);
    }

    /**
     * @dev Complete session and mint credential
     */
    function completeSession(
        uint256 sessionId,
        uint8 learnerRating,
        uint8 teacherRating,
        uint8 proficiencyLevel,
        string memory credentialMetadataURI
    ) external nonReentrant {
        Session storage session = sessions[sessionId];
        require(
            msg.sender == session.teacher || msg.sender == session.learner,
            "Not authorized"
        );
        require(session.state == SessionState.Active, "Session not active");
        require(learnerRating >= 1 && learnerRating <= 5, "Invalid rating");
        require(teacherRating >= 1 && teacherRating <= 5, "Invalid rating");
        
        session.state = SessionState.Completed;
        session.completedAt = block.timestamp;
        session.learnerRating = learnerRating;
        session.teacherRating = teacherRating;
        
        // Calculate payments
        uint256 platformFee = (session.priceInSkill * platformFeePercent) / 100;
        uint256 teacherPayment = session.priceInSkill - platformFee;
        
        // Transfer payments
        skillToken.transfer(session.teacher, teacherPayment);
        skillToken.transfer(treasury, platformFee);
        
        // Mint teaching rewards for teacher
        skillToken.mintForTeaching(
            session.teacher,
            session.durationMinutes,
            session.isMentoring
        );
        
        // Mint credential NFT for learner
        uint256 credentialId = credentialNFT.mintCredential(
            session.learner,
            session.teacher,
            session.skillName,
            session.skillCategory,
            proficiencyLevel,
            session.durationMinutes,
            credentialMetadataURI
        );
        
        emit SessionCompleted(sessionId, credentialId, learnerRating, teacherRating);
    }

    /**
     * @dev Cancel session (with time restrictions)
     */
    function cancelSession(uint256 sessionId) external nonReentrant {
        Session storage session = sessions[sessionId];
        require(
            msg.sender == session.teacher || msg.sender == session.learner,
            "Not authorized"
        );
        require(
            session.state == SessionState.Pending || session.state == SessionState.Active,
            "Cannot cancel"
        );
        
        // Cancel rules: 24h before scheduled time for full refund
        if (block.timestamp < session.scheduledTime - 24 hours) {
            // Full refund
            skillToken.transfer(session.learner, session.priceInSkill);
        } else {
            // Partial refund (50% to learner, 50% to teacher as cancellation fee)
            uint256 halfPrice = session.priceInSkill / 2;
            skillToken.transfer(session.learner, halfPrice);
            skillToken.transfer(session.teacher, halfPrice);
        }
        
        session.state = SessionState.Cancelled;
        
        emit SessionCancelled(sessionId, msg.sender);
    }

    /**
     * @dev Raise dispute (will be handled by governance/arbitration)
     */
    function raiseDispute(uint256 sessionId, string memory disputeDetailsIPFS) external {
        Session storage session = sessions[sessionId];
        require(
            msg.sender == session.teacher || msg.sender == session.learner,
            "Not authorized"
        );
        require(session.state == SessionState.Active, "Invalid session state");
        
        session.state = SessionState.Disputed;
        disputes[sessionId] = disputeDetailsIPFS;
        
        emit DisputeRaised(sessionId, msg.sender);
    }

    /**
     * @dev Resolve dispute (only owner/governance can call)
     */
    function resolveDispute(
        uint256 sessionId,
        uint256 learnerRefundPercent,
        uint256 teacherPaymentPercent
    ) external onlyOwner {
        Session storage session = sessions[sessionId];
        require(session.state == SessionState.Disputed, "Not in dispute");
        require(
            learnerRefundPercent + teacherPaymentPercent <= 100,
            "Invalid percentages"
        );
        
        uint256 learnerRefund = (session.priceInSkill * learnerRefundPercent) / 100;
        uint256 teacherPayment = (session.priceInSkill * teacherPaymentPercent) / 100;
        uint256 remaining = session.priceInSkill - learnerRefund - teacherPayment;
        
        if (learnerRefund > 0) {
            skillToken.transfer(session.learner, learnerRefund);
        }
        if (teacherPayment > 0) {
            skillToken.transfer(session.teacher, teacherPayment);
        }
        if (remaining > 0) {
            skillToken.transfer(treasury, remaining);
        }
        
        session.state = SessionState.Cancelled;
    }

    /**
     * @dev Get session details
     */
    function getSession(uint256 sessionId) external view returns (Session memory) {
        return sessions[sessionId];
    }

    /**
     * @dev Get user's sessions as teacher
     */
    function getTeacherSessions(address teacher) external view returns (uint256[] memory) {
        return teacherSessions[teacher];
    }

    /**
     * @dev Get user's sessions as learner
     */
    function getLearnerSessions(address learner) external view returns (uint256[] memory) {
        return learnerSessions[learner];
    }

    /**
     * @dev Update platform fee (governance function)
     */
    function setPlatformFee(uint256 newFeePercent) external onlyOwner {
        require(newFeePercent <= 10, "Fee too high");
        platformFeePercent = newFeePercent;
    }

    /**
     * @dev Update treasury address
     */
    function setTreasury(address newTreasury) external onlyOwner {
        treasury = newTreasury;
    }
}
