import { expect, test, vi } from 'vitest';
import { handleRequest } from '../../src/provider/index';

// Mock the fetch function globally
vi.stubGlobal('fetch', async (url) => {
  if (url) {
    console.log(`Requesting URL: ${url}`);
    if (url.includes('https://api.anotherprovider.com/v1/') || url.includes('https://api.openai.com/v1/engines/') || url.includes('https://api.anthropic.com/v1/messages')) {
      return {
        status: 200,
        json: async () => ({
          content: [{ text: 'Mock response from Another Provider' }],
          usage: { input_tokens: 2, output_tokens: 2 },
        }),
      };
    }
    console.error(`Unhandled URL: ${url}`); throw new Error('Unhandled URL');
  }
});

test('should handle requests to Another Provider', async () => {
  const requestPayload = {
    model: 'another-provider-model-001',
    messages: [{ role: 'user', content: 'Greetings!' }],
    max_tokens: 50,
    temperature: 0.7,
    top_p: 1,
    stop_sequences: [],
    stream: false,
  };

  const result = await handleRequest(requestPayload, 'mock-another-provider-api-key');

  expect(result).toEqual({
    content: 'Mock response from Another Provider',
    usage: { input_tokens: 2, output_tokens: 2 },
    finish_reason: 'stop',
  });
});
