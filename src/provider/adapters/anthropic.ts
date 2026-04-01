// Local type definitions for InnerPlaintext and HandleRequestResult
interface HandleRequestResult {
  content: string;
  usage: { input_tokens: number; output_tokens: number };
  finish_reason: string;
}

interface InnerPlaintext {
  messages: Array<{ role: string; content: string }>; 
  model: string;
  max_tokens: number;
  temperature: number;
  top_p: number;
  stop_sequences: string[];
  stream: boolean;
}

// Import the constants as necessary
import { MODEL_MAP, RETRY_CONFIG } from 'bootstrap';

function getRetryDelay(attempt: number): number {
  const base = Math.min(
    RETRY_CONFIG.baseDelayMs * Math.pow(2, attempt),
    RETRY_CONFIG.maxDelayMs,
  );
  const jitter = base * RETRY_CONFIG.jitterFactor * (Math.random() * 2 - 1);
  return Math.max(0, base + jitter);
}

export async function handleRequest(inner: InnerPlaintext, apiKey: string, onChunk?: (chunk: string) => void, apiBase?: string, proxySecret?: string): Promise<HandleRequestResult> {
  const anthropicModel = MODEL_MAP[inner.model] ?? inner.model;
  const systemMessage = inner.messages.find((m: { role: string; content: string }) => m.role === 'system');
  const nonSystemMessages = inner.messages.filter((m: { role: string; content: string }) => m.role !== 'system');

  const anthropicRequest: Record<string, unknown> = {
    model: anthropicModel,
    max_tokens: inner.max_tokens,
    messages: nonSystemMessages,
    temperature: inner.temperature,
    top_p: inner.top_p,
    stream: inner.stream,
  };

  if (systemMessage) {
    anthropicRequest.system = systemMessage.content;
  }
  if (inner.stop_sequences.length > 0) {
    anthropicRequest.stop_sequences = inner.stop_sequences;
  }

  const url = (apiBase ?? 'https://api.anthropic.com') + '/v1/messages';
  const isOAuthToken = apiKey.includes('sk-ant-oat');
  const headers: Record<string, string> = {
    'content-type': 'application/json',
    'anthropic-version': '2023-06-01',
  };

  if (proxySecret) {
    headers['x-proxy-secret'] = proxySecret;
  } else if (isOAuthToken) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  } else {
    headers['x-api-key'] = apiKey;
  }

  let lastError: Error | null = null;
  for (let attempt = 0; attempt <= RETRY_CONFIG.maxRetries; attempt++) {
    if (attempt > 0) {
      await new Promise((r) => setTimeout(r, getRetryDelay(attempt - 1)));
    }

    let res: Response;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(anthropicRequest),
      });
    } catch (err) {
      lastError = err as Error;
      continue;
    }

    if (res.status === 200) {
      const body = await res.json();
      return {  
        content: body.content,
        usage: body.usage,
        finish_reason: body.stop_reason,
      };
    }
  }

  throw lastError ?? new Error('max_retries_exceeded');
}