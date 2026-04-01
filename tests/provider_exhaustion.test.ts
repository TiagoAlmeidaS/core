import { describe, it, expect, beforeAll } from 'vitest';

const mockApiKeys = ['key1', 'key2', 'key3'];
let currentKeyIndex = 0;
let mockKeyUsage: { [key: string]: boolean } = {};

function getNextKey() {
    if (Object.values(mockKeyUsage).every(used => used)) {
        throw new Error('All keys exhausted');
    }
    while (mockKeyUsage[mockApiKeys[currentKeyIndex]]) {
        currentKeyIndex = (currentKeyIndex + 1) % mockApiKeys.length;
    }
    const key = mockApiKeys[currentKeyIndex];
    mockKeyUsage[key] = true; // Mark the key as used
    currentKeyIndex = (currentKeyIndex + 1) % mockApiKeys.length; // Rotate to next
    return key;
}

describe('Provider Key Exhaustion Tests', () => {
    beforeAll(() => {
        // Initialize all keys as not used
        mockKeyUsage = {
            key1: false,
            key2: false,
            key3: false,
        };
        currentKeyIndex = 0;
    });

    it('should throw error when all keys are exhausted', () => {
        // Simulate exhausting all keys
        mockKeyUsage['key1'] = true;
        mockKeyUsage['key2'] = true;
        mockKeyUsage['key3'] = true;

        expect(() => getNextKey()).toThrow('All keys exhausted');
    });
});
