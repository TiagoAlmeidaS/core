import { describe, it, expect } from 'vitest';
import { fromHex } from '../src/crypto/index.ts';

describe('Minimal fromHex Tests', () => {
    it('should convert valid hex to Uint8Array', () => {
        const result = fromHex('48656c6c6f'); // 'Hello'
        expect(result).toEqual(new Uint8Array([72, 101, 108, 108, 111]));
    });

    it('should throw error for odd-length hex', () => {
        expect(() => fromHex('123')).toThrowError('Invalid hex: Odd length');
    });

    it('should throw error for non-hex characters', () => {
        expect(() => fromHex('123g')).toThrowError('Invalid hex: Contains non-hex characters');
    });
});