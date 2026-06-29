export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OpenAIClient {
  chat(params: {
    model: string;
    messages: ChatMessage[];
    temperature?: number;
  }): Promise<string>;
  generateItinerary(prompt: string): Promise<string>;
}
