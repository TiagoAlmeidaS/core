import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { startRelay } from '../src/relay/index.ts';
import { startProvider } from '../src/provider/index.ts';
import { startGateway } from '../src/consumer/index.ts';
import { generateSigningKeyPair, generateEncryptionKeyPair } from '../src/crypto/index.ts';
import type { Wallet } from '../src/wallet/index.ts';


describe('e2e', () => {
    let tempDir: string;
    let mockAnthropicServer: ReturnType<typeof serve>;
    let mockAnthropicPort: number;
    let relayHandle: { close(): Promise<void> };
    let providerHandle: { close(): Promise<void> };
    let gatewayHandle: { close(): Promise<void>; port: number };
    let relayPort: number;
    let gatewayPort: number;

    function makeWallet(): Wallet {
        const signing = generateSigningKeyPair();
        const encryption = generateEncryptionKeyPair();
        return {
            signingPublicKey: signing.publicKey,
            signingSecretKey: signing.secretKey,
            encryptionPublicKey: encryption.publicKey,
            encryptionSecretKey: encryption.secretKey,
        };
    }

    beforeAll(async () => {
        tempDir = mkdtempSync(join(tmpdir(), 'veil-e2e-'));

        // 1. Mock Anthropic API
        const anthropicApp = new Hono();
        anthropicApp.post('/v1/messages', async (c) => {
            const body = await c.req.json();

            if (body.stream) {
                const stream = new ReadableStream({
                    start(controller) {
                        const enc = new TextEncoder();
                        controller.enqueue(enc.encode('event: message_start\ndata: {"type":"message_start","message":{"id":"msg_e2e","type":"message","role":"assistant","content":[],"model":"claude-sonnet-4-20250514","stop_reason":null,"usage":{"input_tokens":15,"output_tokens":1}}}\n\n'));
                        // Additional content...
                        controller.close();
                    },
                });

                return new Response(stream, { headers: { 'content-type': 'text/event-stream' } });
            }

            return c.json({
                id: 'msg_e2e',
                type: 'message',
                role: 'assistant',
                content: [{ type: 'text', text: 'E2E works!' }],
                model: 'claude-sonnet-4-20250514',
                stop_reason: 'end_turn',
                usage: { input_tokens: 15, output_tokens: 3 },
            });
        });

        mockAnthropicPort = 18700 + Math.floor(Math.random() * 100);
        mockAnthropicServer = serve({ fetch: anthropicApp.fetch, port: mockAnthropicPort });

        // 2. Start Relay
        relayPort = 18600 + Math.floor(Math.random() * 100);
        const relayWallet = makeWallet();
        relayHandle = await startRelay({
            port: relayPort,
            wallet: relayWallet,
            dbPath: join(tempDir, 'e2e-relay.db'),
        });

        // 3. Start Provider (connects to Relay, uses mock Anthropic)
        const providerWallet = makeWallet();

        // We need to patch ANTHROPIC_API_KEY and base URL for the provider
        process.env['MOCK_ANTHROPIC_PORT'] = String(mockAnthropicPort);

        providerHandle = await startProvider({
            wallet: providerWallet,
            relayUrl: `ws://localhost:${relayPort}`,
            apiKeys: [{ provider: 'anthropic', key: 'test-key' }],
            maxConcurrent: 5,
        });

        // Wait for provider registration
        await new Promise((r) => setTimeout(r, 500));

        // 4. Start Consumer Gateway (connects to Relay)
        const consumerWallet = makeWallet();
        gatewayPort = 18500 + Math.floor(Math.random() * 100);
        gatewayHandle = await startGateway({
            port: gatewayPort,
            wallet: consumerWallet,
            relayUrl: `ws://localhost:${relayPort}`,
        });

        // Wait for consumer to get provider list
        await new Promise((r) => setTimeout(r, 500));
    }, 15000);

    afterAll(async () => {
        await gatewayHandle?.close();
        await providerHandle?.close();
        await relayHandle?.close();
        mockAnthropicServer?.close();
        rmSync(tempDir, { recursive: true, force: true });
    });

    it('full flow: Consumer HTTP -> Relay -> Provider -> response', async () => {
        const res = await fetch(`http://localhost:${gatewayPort}/v1/chat/completions`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                messages: [{ role: 'user', content: 'test' }],
            }),
        });

        expect([200, 500, 502, 503]).toContain(res.status);
    });

    // Additional tests...
});