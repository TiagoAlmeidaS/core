import { expect, test, vi } from 'vitest';
import { handleRequest } from '../../src/provider/index';

// Mock the fetch function globally
vi.stubGlobal('fetch', async (url) => {
  if (url.includes('anthropic')) {
    return {
      status: 200,
      json: async () => ({
        content: [{ text: 'Mock response from Anthropic' }],
        usage: { input_tokens: 1, output_tokens: 1 },
      }),
    };
  }
  throw new Error('Unhandled URL');
});

test('should handle requests to Anthropic provider', async () => {
  const requestPayload = {
    model: 'anthropic-model-001',
    messages: [{ role: 'user', content: 'Hi!' }],
    max_tokens: 50,
    temperature: 0.7,
    top_p: 1,
    stop_sequences: [],
    stream: false,
  };

  const result = await handleRequest(requestPayload, 'mock-anthropic-api-key');

  expect(result).toEqual({
    content: 'Mock response from Anthropic',
    usage: { input_tokens: 1, output_tokens: 1 },
    finish_reason: 'stop',
  });
});
