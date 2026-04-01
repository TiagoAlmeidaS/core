// src/provider/adapters/types.ts

export interface ProviderAdapter {
    sendRequest(request: any): Promise<any>;
    getModels(): Promise<string[]>;
    extractUsage(): Promise<any>;
}

// src/provider/adapters/anthropic.ts

import { ProviderAdapter } from './types';

export class AnthropicAdapter implements ProviderAdapter {
    async sendRequest(request: any): Promise<any> {
        // Implement Anthropic API request logic here
    }

    async getModels(): Promise<string[]> {
        return [] // Implement fetching models
    }

    async extractUsage(): Promise<any> {
        // Implement usage extraction logic
    }
}

// src/provider/adapters/openai.ts

import { ProviderAdapter } from './types';

export class OpenAIAdapter implements ProviderAdapter {
    async sendRequest(request: any): Promise<any> {
        // Implement OpenAI API request logic here
    }

    async getModels(): Promise<string[]> {
        return [] // Implement fetching models
    }

    async extractUsage(): Promise<any> {
        // Implement usage extraction logic
    }
}

// src/provider/adapters/google.ts

import { ProviderAdapter } from './types';

export class GoogleAdapter implements ProviderAdapter {
    async sendRequest(request: any): Promise<any> {
        // Implement Google API request logic here
    }

    async getModels(): Promise<string[]> {
        return [] // Implement fetching models
    }

    async extractUsage(): Promise<any> {
        // Implement usage extraction logic
    }
}
