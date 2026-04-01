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

// OpenAI-compatible types
interface ChatCompletionRequest {
  model: string;
  messages: Message[];
  stream?: boolean;
  temperature?: number;
  max_tokens?: number;
  top_p?: number;
  stop?: string | string[];
}

interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

interface ChatCompletionResponse {
  id: string;
  object: 'chat.completion';
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: { role: 'assistant'; content: string };
    finish_reason: 'stop' | 'length';
  }>; 
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export class GoogleGeminiAdapter {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async sendRequest(request: ChatCompletionRequest): Promise<ChatCompletionResponse> {
    const response = await fetch('https://api.googlegemini.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error('Failed to fetch Google Gemini response');
    }

    const data = await response.json();
    return data;
  }

  async getModels() {
    // Method to get available models from Google Gemini
    const response = await fetch('https://api.googlegemini.com/v1/models', {
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    const data = await response.json();
    return data.models;
  }

  extractUsage(response: ChatCompletionResponse) {
    // Extract and return usage from response
    return response.usage;
  }
}