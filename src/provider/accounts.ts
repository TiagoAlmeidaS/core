// Importing necessary modules
import fs from 'fs';
import path from 'path';

// Types for API keys
interface APIKey {
  provider: string;
  key: string;
  isHealthy: boolean;
  cooldownUntil?: number;
}

export class MultiAccountPool {
// Track API key states
private keyStates: Map<string, number> = new Map(); // Track request counts for each key
private cooldownMap: Map<string, number> = new Map(); // Cooldown state for each key

// Cooldown period in milliseconds
private cooldownDuration: number = 60 * 1000;

  
  // Method to mark a key as cooldown
  public markKeyAsCooldown(key: string) {
    this.cooldownMap.set(key, Date.now() + this.cooldownDuration);
    const apiKey = this.apiKeys.find(apiKey => apiKey.key === key);
    if (apiKey) {
      apiKey.isHealthy = false;
    }
  }
  
  // Method to refresh key states based on cooldown
  private refreshKeyStates() {
    const now = Date.now();
    this.apiKeys.forEach(apiKey => {
      if (this.cooldownMap.has(apiKey.key)) {
        if (now >= this.cooldownMap.get(apiKey.key)!) {
          this.cooldownMap.delete(apiKey.key); // Remove from cooldown
          apiKey.isHealthy = true; // Refresh state
        }
      }
    });
  }

  // Consolidated getNextKey method
  public getNextKey(): { provider: string; key: string; index: number } | null {
    this.refreshKeyStates(); // Refresh key states before fetching the next

    // Check for all keys in cooldown
    if (this.apiKeys.every(apiKey => !apiKey.isHealthy)) {
      return null; // All keys are exhausted
    }

    // Round-robin selection
    while (this.apiKeys.length > 0) {
      const apiKey = this.apiKeys[this.currentIndex];
      this.currentIndex = (this.currentIndex + 1) % this.apiKeys.length;

      // Check if the key is healthy
      if (apiKey.isHealthy) {
        return { provider: apiKey.provider, key: apiKey.key, index: this.currentIndex };
      }
    }
    return null; // All keys are exhausted
  }
  private apiKeys: APIKey[] = [];
  private currentIndex: number = 0;
  
  constructor() {
    this.loadKeys();
  }

  // Load API keys from provider.json
  private loadKeys() {
    const filePath = path.resolve(__dirname, '..', 'provider.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    const keys = JSON.parse(data).apiKeys;
    this.apiKeys = keys.map((key: string) => ({ provider: 'ProviderName', key, isHealthy: true }));
  }

  
}