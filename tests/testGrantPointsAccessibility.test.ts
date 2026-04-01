import { grantPoints } from '../src/rbob/ledger.ts';

describe('Grant Points Accessibility Test', () => {
    it('should correctly import grantPoints function', () => {
        expect(grantPoints).toBeDefined();  // Verify that grantPoints is defined
        expect(typeof grantPoints).toBe('function');  // Verify that it is a function
    });
});
