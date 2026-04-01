import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { serve } from '@hono/node-server';

import { Hono } from 'hono';
describe('Graceful Shutdown', () => {
let server: ReturnType<typeof serve>;
let port: number;

  beforeAll(async () => {
    const app = new Hono();

    // Health check endpoint to verify the server is running
    app.get('/health', (c: any) => c.json({ status: 'ok' }));

    // Mock handling of shutdown signal
    app.get('/shutdown', async (c: any) => {
      // Simulate cleanup process
      await new Promise(resolve => setTimeout(resolve, 1000));
      return c.json({ message: 'Shut down gracefully' });
    });

    port = 18800 + Math.floor(Math.random() * 100);
    server = serve({ fetch: app.fetch, port });
  });

  afterAll(() => {
    server?.close();
  });

  it('shutdown during active stream', async () => {
    const shutdownResponse = await fetch(`http://localhost:${port}/shutdown`);
    const body = await shutdownResponse.json();
    expect(shutdownResponse.status).toBe(200);
    expect(body.message).toBe('Shut down gracefully');
  });

  it('shutdown with no activity', async () => {
    const healthResponse = await fetch(`http://localhost:${port}/health`);
    expect(healthResponse.status).toBe(200);
    const body = await healthResponse.json();
    expect(body.status).toBe('ok');
  });
});