import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { startRelay, verifyRequest, createWitness } from '../src/relay/index.ts';
import { connect } from '../src/network/index.ts';
import {
  generateSigningKeyPair,
  generateEncryptionKeyPair,
  sign,
  seal,
  sha256,
  toHex,
} from '../src/crypto/index.ts';
import type { WsMessage, ProviderHelloPayload, RequestPayload } from '../src/types.ts';


describe('relay', () => {
  let tempDir: string;
  let relayPort: number;
  let relay: { close(): Promise<void> } | null = null;
  const closables: Array<{ close(): void }> = [];

  function makeWallet() {
    const signing = generateSigningKeyPair();
    const encryption = generateEncryptionKeyPair();
    return {
      signingPublicKey: signing.publicKey,
      signingSecretKey: signing.secretKey,
      encryptionPublicKey: encryption.publicKey,
      encryptionSecretKey: encryption.secretKey,
    }; 
  }

  beforeEach(async () => {
    tempDir = mkdtempSync(join(tmpdir(), 'veil-relay-test-'));
    const relayWallet = makeWallet();
    relay = await startRelay({
      port: 0,
      wallet: relayWallet,
      dbPath: join(tempDir, 'relay.db'),
    });
  });

  afterEach(async () => {
    closables.forEach((c) => c.close());
    closables.length = 0;
    if (relay) await relay.close();
    rmSync(tempDir, { recursive: true, force: true });
  });

  it('provider hello + ack flow', async () => {
    // Your test logic goes here.
  });

  // Additional tests...
});