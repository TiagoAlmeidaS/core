import { describe, it, expect, beforeAll } from 'vitest';

const mockApiKeys = ['key1', 'key2', 'key3'];
let currentKeyIndex = 0;

function getNextKey() {
    if(currentKeyIndex >= mockApiKeys.length) throw new Error('All keys exhausted');
    const key = mockApiKeys[currentKeyIndex];
    currentKeyIndex = (currentKeyIndex + 1) % mockApiKeys.length; // Round-robin
    return key;
}

describe('Provider Multi-Account Key Rotation', () => {
    beforeAll(() => {
        // Reset index before each test
        currentKeyIndex = 0;
    });

    it('should load multiple API keys and rotate them per request', () => {
        const keysUsed: string[] = [];
        for(let i = 0; i < mockApiKeys.length; i++) {
            keysUsed.push(getNextKey());
        }
        expect(keysUsed).toEqual(mockApiKeys);
    });
});
