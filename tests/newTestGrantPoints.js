import { grantPoints } from '../dist/rbob/ledger.cjs';

console.log('Testing grantPoints function directly');

try {
    grantPoints('exampleContributor', 2, 10, 1, 'someReason');
    console.log('Points granted successfully');
} catch (error) {
    console.error('Error occurred while granting points:', error);
}