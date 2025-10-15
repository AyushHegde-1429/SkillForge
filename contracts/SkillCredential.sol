// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SkillCredential
 * @dev Soulbound NFT credentials for completed learning sessions
 * Non-transferable, composable skill graph
 */
contract SkillCredential is ERC721, ERC721URIStorage, Ownable {
    uint256 private _tokenIdCounter;
    
    // Soulbound: prevent transfers
    bool public transfersEnabled = false;
    
    // Credential metadata
    struct Credential {
        string skillName;
        string skillCategory;
        uint8 proficiencyLevel; // 1-5
        address teacher;
        address learner;
        uint256 sessionDuration; // in minutes
        uint256 completionDate;
        uint256 reputationScore; // 0-100
        string[] peerAttestations; // IPFS hashes
    }
    
    mapping(uint256 => Credential) public credentials;
    
    // User's skill graph
    mapping(address => uint256[]) public userCredentials;
    mapping(address => mapping(string => uint256[])) public skillsByCategory;
    
    // Authorized minters (SessionEscrow contract)
    mapping(address => bool) public authorizedMinters;
    
    // Reputation decay (30 days = 100%, 365 days = 50%)
    uint256 public constant DECAY_PERIOD = 365 days;
    
    event CredentialMinted(
        uint256 indexed tokenId,
        address indexed learner,
        address indexed teacher,
        string skillName,
        uint8 proficiencyLevel
    );
    event PeerAttestationAdded(uint256 indexed tokenId, string attestationHash);
    event ReputationUpdated(uint256 indexed tokenId, uint256 newScore);

    constructor() ERC721("SkillForge Credential", "SKILLNFT") Ownable(msg.sender) {}

    /**
     * @dev Authorize contracts to mint credentials
     */
    function setAuthorizedMinter(address minter, bool status) external onlyOwner {
        authorizedMinters[minter] = status;
    }

    /**
     * @dev Mint a new skill credential (called by SessionEscrow after session completion)
     */
    function mintCredential(
        address learner,
        address teacher,
        string memory skillName,
        string memory skillCategory,
        uint8 proficiencyLevel,
        uint256 sessionDuration,
        string memory metadataURI
    ) external returns (uint256) {
        require(authorizedMinters[msg.sender], "Not authorized to mint");
        require(proficiencyLevel >= 1 && proficiencyLevel <= 5, "Invalid proficiency level");
        
        uint256 tokenId = _tokenIdCounter++;
        
        _safeMint(learner, tokenId);
        _setTokenURI(tokenId, metadataURI);
        
        credentials[tokenId] = Credential({
            skillName: skillName,
            skillCategory: skillCategory,
            proficiencyLevel: proficiencyLevel,
            teacher: teacher,
            learner: learner,
            sessionDuration: sessionDuration,
            completionDate: block.timestamp,
            reputationScore: 75, // Initial score
            peerAttestations: new string[](0)
        });
        
        userCredentials[learner].push(tokenId);
        skillsByCategory[learner][skillCategory].push(tokenId);
        
        emit CredentialMinted(tokenId, learner, teacher, skillName, proficiencyLevel);
        
        return tokenId;
    }

    /**
     * @dev Add peer attestation (IPFS hash of signed review)
     */
    function addPeerAttestation(uint256 tokenId, string memory attestationHash) external {
        require(_ownerOf(tokenId) != address(0), "Token does not exist");
        
        Credential storage cred = credentials[tokenId];
        cred.peerAttestations.push(attestationHash);
        
        // Increase reputation score slightly
        if (cred.reputationScore < 100) {
            cred.reputationScore = cred.reputationScore + 5 > 100 ? 100 : cred.reputationScore + 5;
        }
        
        emit PeerAttestationAdded(tokenId, attestationHash);
        emit ReputationUpdated(tokenId, cred.reputationScore);
    }

    /**
     * @dev Get time-decayed reputation score
     */
    function getEffectiveReputation(uint256 tokenId) public view returns (uint256) {
        Credential memory cred = credentials[tokenId];
        uint256 timeSinceCompletion = block.timestamp - cred.completionDate;
        
        if (timeSinceCompletion >= DECAY_PERIOD) {
            return cred.reputationScore / 2; // 50% after 1 year
        }
        
        // Linear decay from 100% to 50% over DECAY_PERIOD
        uint256 decayFactor = 100 - ((timeSinceCompletion * 50) / DECAY_PERIOD);
        return (cred.reputationScore * decayFactor) / 100;
    }

    /**
     * @dev Get all credentials for a user
     */
    function getUserCredentials(address user) external view returns (uint256[] memory) {
        return userCredentials[user];
    }

    /**
     * @dev Get credentials by category for a user
     */
    function getUserCredentialsByCategory(address user, string memory category) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return skillsByCategory[user][category];
    }

    /**
     * @dev Get detailed credential information
     */
    function getCredentialDetails(uint256 tokenId) external view returns (
        string memory skillName,
        string memory skillCategory,
        uint8 proficiencyLevel,
        address teacher,
        address learner,
        uint256 sessionDuration,
        uint256 completionDate,
        uint256 currentReputation,
        uint256 attestationCount
    ) {
        Credential memory cred = credentials[tokenId];
        return (
            cred.skillName,
            cred.skillCategory,
            cred.proficiencyLevel,
            cred.teacher,
            cred.learner,
            cred.sessionDuration,
            cred.completionDate,
            getEffectiveReputation(tokenId),
            cred.peerAttestations.length
        );
    }

    /**
     * @dev Override transfer functions to make NFT soulbound
     */
    function _update(address to, uint256 tokenId, address auth)
        internal
        override
        returns (address)
    {
        address from = _ownerOf(tokenId);
        
        // Allow minting (from == address(0)) but prevent transfers unless enabled by owner
        if (from != address(0) && !transfersEnabled) {
            revert("Soulbound: Transfer not allowed");
        }
        
        return super._update(to, tokenId, auth);
    }

    /**
     * @dev Emergency function to enable transfers (governance decision)
     */
    function setTransfersEnabled(bool enabled) external onlyOwner {
        transfersEnabled = enabled;
    }

    // Required overrides
    function tokenURI(uint256 tokenId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (string memory)
    {
        return super.tokenURI(tokenId);
    }

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721, ERC721URIStorage)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}
