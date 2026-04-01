import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { handleRequest } from '../src/provider/index.ts';
import type { InnerPlaintext } from '../src/types.ts';

describe('provider', () => {
  let mockServer: ReturnType<typeof serve>;
  let mockPort: number;

  // Mock Anthropic API
  beforeAll(async () => {
    const app = new Hono();
    let callCount = 0;

    app.post('/v1/messages', async (c) => {
      callCount++;
      const body = await c.req.json();

      // Simulate 429 on first call for retry test
      if (body.model === 'retry-test' && callCount === 1) {
        return c.json({ error: { message: 'rate_limit' } }, 429);
      }

      if (body.stream) {
        // Return SSE stream
        const stream = new ReadableStream({
          start(controller) {
            const enc = new TextEncoder();
            controller.enqueue(enc.encode('event: message_start\ndata: {"type":"message_start","message":{"id":"msg_test","type":"message","role":"assistant","content":[],"model":"claude-sonnet-4-20250514","stop_reason":null,"usage":{"input_tokens":10,"output_tokens":1}}}\n\n'));
            // Additional content...
            controller.close();
          },
        });

        return new Response(stream, {
          headers: { 'content-type': 'text/event-stream' },
        });
      }

      // Non-streaming response
      return c.json({
        id: 'msg_test',
        type: 'message',
        role: 'assistant',
        content: [{ type: 'text', text: 'Hello from mock!' }],
        model: 'claude-sonnet-4-20250514',
        stop_reason: 'end_turn',
        usage: { input_tokens: 10, output_tokens: 5 },
      });
    });

    mockPort = 18900 + Math.floor(Math.random() * 100);
    mockServer = serve({ fetch: app.fetch, port: mockPort });
  });

  afterAll(() => {
    mockServer?.close();
  });

  it('handleRequest non-streaming with mock Anthropic', async () => {
    const inner: InnerPlaintext = {
      messages: [{ role: 'user', content: 'hello' }],
      model: 'claude-sonnet-4-20250514',
      max_tokens: 100,
      temperature: 1,
      top_p: 1,
      stop_sequences: [],
      stream: false,
    };

    const result = await handleRequest(inner, 'test-key', undefined, `http://localhost:${mockPort}`);
    expect(result.content).toBe('Hello from mock!');
    expect(result.usage.input_tokens).toBe(10);
    expect(result.usage.output_tokens).toBe(5);
    expect(result.finish_reason).toBe('stop');
  });

  // Additional tests... 
});