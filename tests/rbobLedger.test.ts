// import { describe, it, expect, beforeEach } from 'vitest';
// import { grantPoints, getBalance, getLeaderboard, exportLedgerToJSON, pointsLedgerDB } from '../dist/rbob/ledger.cjs'; // Updated import to compiled version

// // Test Suite for RBOB Points Ledger
// 
import { describe, it, expect, beforeEach } from 'vitest';
import { grantPoints, pointsLedgerDB } from '../src/rbob/ledger.ts';

describe('RBOB Points Ledger Tests', () => {
  // Restoring to run tests again // Test Suite for RBOB Points Ledger // Test Suite for RBOB Points Ledger
// 
//   // Ensure the ledger is populated before each test
//   beforeEach(() => {
//     // Reset the ledger before each test
//     pointsLedgerDB.exec('DELETE FROM ledger');
// 
//     // Clear the ledger before tests
//     grantPoints('exampleContributor', 1, 10, 1, 'someReason'); // Resetting test contribution
//   });
// 
//   it('should allow granting points without admin approval in this phase', () => { // Restoring Grant Functionality test 
      console.log('Before calling grantPoints');
      expect(grantPoints('exampleContributor', 2, 10, 1, 'someReason')).not.toThrow();
    }); // Grant Test Implementation  describe('Grant Functionality', () => { // Restoring Grant Functionality test
//     it('should allow granting points without admin approval in this phase', () => {
//       console.log('Before calling grantPoints');
//         expect(grantPoints('exampleContributor', 2, 10, 1, 'someReason')).not.toThrow(); // Testing grant points
//     });
//   });
// 
//   // Test Balance Functionality
//   describe('Balance Functionality', () => {
//     it('should return the correct points balance for the contributor', () => {
//       expect(getBalance('exampleContributor')).toEqual(10);
//     });
//   });
// 
//   // Test Leaderboard Functionality
//   describe('Leaderboard Functionality', () => {
//     it('should return the leaderboard sorted by total points', () => {
//       expect(getLeaderboard()).toEqual([{ contributor: 'exampleContributor', totalPoints: 10 }]);
//     });
//   });
// 
//   // Test JSON Export
//   describe('JSON Export', () => {
//     it('should export points ledger as JSON adhering to on-chain format', () => {
//       const result = exportLedgerToJSON();
//       expect(result).toEqual(expect.any(String));
//     });
//   });
// });
