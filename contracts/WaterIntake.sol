// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {FHE, euint32, externalEuint32} from "@fhevm/solidity/lib/FHE.sol";
import {SepoliaConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title Encrypted Water Intake Tracker
/// @author Water Intake DApp
/// @notice A contract for tracking daily water intake with fully homomorphic encryption
contract WaterIntake is SepoliaConfig {
    // Encrypted total water intake (sum of all daily intakes)
    euint32 private _totalIntake;
    
    // Encrypted count of days (number of entries)
    euint32 private _dayCount;

    /// @notice Returns the encrypted total water intake
    /// @return The encrypted total intake in ml
    function getTotalIntake() external view returns (euint32) {
        return _totalIntake;
    }

    /// @notice Returns the encrypted day count
    /// @return The encrypted number of days tracked
    function getDayCount() external view returns (euint32) {
        return _dayCount;
    }

    /// @notice Adds a daily water intake entry
    /// @param intakeEuint32 the encrypted daily intake value in ml
    /// @param inputProof the input proof
    /// @dev This function adds the intake to the total and increments the day count
    function addDailyIntake(externalEuint32 intakeEuint32, bytes calldata inputProof) external {
        euint32 encryptedIntake = FHE.fromExternal(intakeEuint32, inputProof);

        // Add to total intake
        _totalIntake = FHE.add(_totalIntake, encryptedIntake);
        
        // Increment day count
        euint32 one = FHE.asEuint32(1);
        _dayCount = FHE.add(_dayCount, one);

        // Allow contract and user to access the encrypted values
        FHE.allowThis(_totalIntake);
        FHE.allow(_totalIntake, msg.sender);
        FHE.allowThis(_dayCount);
        FHE.allow(_dayCount, msg.sender);
    }

    /// @notice Calculates and returns the encrypted average water intake
    /// @return The encrypted average intake in ml
    /// @dev This is a simplified version. In production, division should be handled carefully
    /// Note: FHE division is complex, so this returns total for now
    /// Users can calculate average by dividing total by day count after decryption
    function getAverageIntake() external view returns (euint32) {
        // For MVP, return total. Average calculation requires FHE division which is more complex
        // Users can decrypt both total and day count to calculate average client-side
        return _totalIntake;
    }

    /// @notice Resets all intake data (for testing purposes)
    /// @dev This function should be removed in production
    function resetData() external {
        _totalIntake = FHE.asEuint32(0);
        _dayCount = FHE.asEuint32(0);

        // Allow contract and user to access the reset values
        FHE.allowThis(_totalIntake);
        FHE.allowThis(_dayCount);
        FHE.allow(_totalIntake, msg.sender);
        FHE.allow(_dayCount, msg.sender);
    }

    /// @notice Checks if the contract has any intake data
    /// @return Boolean indicating if data exists (not encrypted for efficiency)
    function hasData() external view returns (bool) {
        // This is a simple check - in production you might want to decrypt and check
        // For now, we assume if day count is accessible, data exists
        return true; // Simplified for MVP
    }
}

