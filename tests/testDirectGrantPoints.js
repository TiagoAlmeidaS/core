import { grantPoints } from '../dist/rbob/ledger.cjs';

try {
    grantPoints('exampleContributor', 2, 10, 1, 'someReason');
    console.log('Points granted successfully');
} catch (error) {
    console.error('Error granting points:', error);
}