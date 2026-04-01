declare module 'types' {
  export type MessageType =
    | 'provider_hello'
    | 'provider_ack'
    | 'request'
    | 'response'
    | 'stream_start'
    | 'stream_chunk'
    | 'stream_end'
    | 'error'
    | 'ping'
    | 'pong'
    | 'list_providers'
    | 'provider_list';

  export interface WsMessage {
    type: MessageType;
    request_id?: string;
    payload?: unknown;
    timestamp: number;
  }

  export interface InnerPlaintext {
    messages: Array<{ role: string; content: string }>; 
    model: string;
    max_tokens: number;
    temperature: number;
    top_p: number;
    stop_sequences: string[];
    stream: boolean;
  }
}