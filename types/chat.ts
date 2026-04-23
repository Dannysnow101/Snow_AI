export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  type: 'text' | 'image';
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}