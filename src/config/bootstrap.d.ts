declare module 'bootstrap' {
  export const OFFICIAL_RELAY_URL: string;
  export const PROTOCOL_VERSION: number;
  export const DEFAULT_GATEWAY_PORT: number;
  export const DEFAULT_RELAY_PORT: number;
  export const MAX_REQUEST_AGE_MS: number;
  export const PING_INTERVAL_MS: number;
  export const PONG_TIMEOUT_MS: number;
  export const MAX_MESSAGE_SIZE: number;
  export const WS_RECONNECT_BASE_MS: number;
  export const WS_RECONNECT_MAX_MS: number;
  export const RETRY_CONFIG: {
    maxRetries: number;
    baseDelayMs: number;
    maxDelayMs: number;
    jitterFactor: number;
  };
  export const MODELS: ReadonlyArray<{ id: string; created: number; }>;  
  export const MODEL_MAP: Record<string, string>;
}