import { grantPoints } from '../src/rbob/ledger.ts';

describe('Grant Points Functionality', () => {
    it('should allow granting points', () => {
        expect(grantPoints('exampleContributor', 2, 10, 1, 'someReason')).not.toThrow();  // Directly test grantPoints
    });
});
