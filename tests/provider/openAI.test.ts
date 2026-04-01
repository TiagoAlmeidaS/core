import { expect, test, vi } from 'vitest';
import { handleRequest } from '../../src/provider/index';

// Mock the fetch function globally
vi.stubGlobal('fetch', async (url) => {
  if (url && (url.includes('https://api.openai.com/v1/engines/') || url.includes('https://api.anthropic.com/v1/messages'))) {
    return {
      status: 200,
      json: async () => ({
        content: [{ text: 'Mock response from OpenAI' }],
        usage: { input_tokens: 1, output_tokens: 1 },
      }),
    };
  }
  console.error(`Unhandled URL: ${url}`); throw new Error('Unhandled URL');
});

test('should handle requests to OpenAI provider', async () => {
  const requestPayload = {
    model: 'openai-model-001',
    messages: [{ role: 'user', content: 'Hello!' }],
    max_tokens: 50,
    temperature: 0.7,
    top_p: 1,
    stop_sequences: [],
    stream: false,
  };

  const result = await handleRequest(requestPayload, 'mock-openai-api-key');

  expect(result).toEqual({
    content: 'Mock response from OpenAI',
    usage: { input_tokens: 1, output_tokens: 1 },
    finish_reason: 'stop',
  });
});
