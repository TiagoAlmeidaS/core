import { OpenAIAdapter } from '../src/provider/adapters/openai';
import { GoogleGeminiAdapter } from '../src/provider/adapters/google';
import type { ChatCompletionRequest } from '../src/types';
import { describe, test, expect, vi } from 'vitest';

// Mock API key for testing
const mockApiKey = 'mock-api-key';

// Initialize adapter instances
describe('Provider Adapters', () => {
  let openAIAdapter: OpenAIAdapter;
  let googleAdapter: GoogleGeminiAdapter;

  beforeEach(() => {
    openAIAdapter = new OpenAIAdapter(mockApiKey);
    googleAdapter = new GoogleGeminiAdapter(mockApiKey);
  });

  test('OpenAI Adapter: Send request and receive response', async () => {
    const request: ChatCompletionRequest = {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'user', content: 'Hello, world!' }
      ],
      temperature: 0.7,
      max_tokens: 100
    };

    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        statusText: 'OK',
        redirected: false,
        type: 'basic',
        url: 'https://api.openai.com/v1/chat/completions',
        body: null,
        bodyUsed: false,
        clone: () => new Response(JSON.stringify({}), { status: 200 }),
        arrayBuffer: async () => new ArrayBuffer(8),
        blob: async () => new Blob(),
        formData: async () => new FormData(),
        text: async () => 'Sample text',
        headers: new Headers({
          'Content-Type': 'application/json'
        }),
        json: async () => Promise.resolve({
          id: '1',
          object: 'chat.completion',
          choices: [{ index: 0, message: { role: 'assistant', content: 'Hello!' }, finish_reason: 'stop' }],
          usage: { prompt_tokens: 4, completion_tokens: 5, total_tokens: 9 }
        }),
        bytes: async () => new Uint8Array(8) // Adding missing bytes
      })
    ) as typeof fetch;

    const response = await openAIAdapter.sendRequest(request);
    expect(response.choices[0].message.content).toBe('Hello!');
    expect(global.fetch).toHaveBeenCalledWith('https://api.openai.com/v1/chat/completions', expect.any(Object));
  });

  test('Google Gemini Adapter: Send request and receive response', async () => {
    const request: ChatCompletionRequest = {
      model: 'gemini-1.0',
      messages: [
        { role: 'user', content: 'Hello from Gemini!' }
      ],
      temperature: 0.6,
      max_tokens: 100
    };

    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        statusText: 'OK',
        redirected: false,
        type: 'basic',
        url: 'https://api.googlegemini.com/v1/chat/completions',
        body: null,
        bodyUsed: false,
        clone: () => new Response(JSON.stringify({}), { status: 200 }),
        arrayBuffer: async () => new ArrayBuffer(8),
        blob: async () => new Blob(),
        formData: async () => new FormData(),
        text: async () => 'Sample text',
        headers: new Headers({
          'Content-Type': 'application/json'
        }),
        json: async () => Promise.resolve({
          id: '1',
          object: 'chat.completion',
          choices: [{ index: 0, message: { role: 'assistant', content: 'Hi there!' }, finish_reason: 'stop' }],
          usage: { prompt_tokens: 4, completion_tokens: 6, total_tokens: 10 }
        }),
        bytes: async () => new Uint8Array(8) // Adding missing bytes
      })
    ) as typeof fetch;

    const response = await googleAdapter.sendRequest(request);
    expect(response.choices[0].message.content).toBe('Hi there!');
    expect(global.fetch).toHaveBeenCalledWith('https://api.googlegemini.com/v1/chat/completions', expect.any(Object));
  });
});