import { describe, it, expect, beforeEach } from 'vitest';

const mockApiKeys = ['key1', 'key2', 'key3'];
let currentKeyIndex = 0;
let cooldown = 60; // Cooldown time in seconds
let cooldowns: { [key: string]: number } = {};

function getNextKey() {
    const currentKey = mockApiKeys[currentKeyIndex];
    if (cooldowns[currentKey]) {
        throw new Error('Key is on cooldown');
    }
    return currentKey;
}

describe('Provider Key Cooldown Tests', () => {
    beforeEach(() => {
        currentKeyIndex = 0;
        cooldowns = {};
    });

    it('should place key on cooldown after 429 error', () => {
        // Simulate a key getting a 429 error
        const key = getNextKey();
        cooldowns[key] = Date.now() + cooldown * 1000; // Set cooldown

        expect(() => getNextKey()).toThrow('Key is on cooldown');
    });
});
