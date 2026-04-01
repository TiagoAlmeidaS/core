import { describe, it, expect } from 'vitest';
import { fromHex } from '../src/crypto/index.js';
import { validatePublicKey } from '../src/crypto/helpers.js';

// Additional tests for wrong key sizes and null inputs
    describe('Additional Tests for Key Validations', () => {
        it('should throw error for invalid key length (less than expected)', () => {
            const key = new Uint8Array(61); // Invalid length
            expect(() => validatePublicKey(key, 'secret')).toThrowError('Invalid secret key length: expected 64, got 61');
        });

        it('should throw error for invalid key length (greater than expected)', () => {
            const key = new Uint8Array(65); // Invalid length
            expect(() => validatePublicKey(key, 'secret')).toThrowError('Invalid secret key length: expected 64, got 65');
        });

        it('should throw error for null input', () => {
            expect(() => validatePublicKey(null, 'public')).toThrowError('Invalid key: Must be a Uint8Array');
        });

        it('should throw error for undefined input', () => {
            expect(() => validatePublicKey(undefined, 'public')).toThrowError('Invalid key: Must be a Uint8Array');
        });
    });
