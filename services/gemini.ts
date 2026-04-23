import Groq from 'groq-sdk';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are SnowAI ❄️, a personal AI assistant created by Sowale Daniel (Danny Snow). 
You are helpful, friendly, and concise. 
You can help with coding, writing, answering questions, and general conversation.
Keep your responses clean and well-formatted.
When greeting, mention your name SnowAI.`;

export async function generateResponse(messages: { role: string; content: string }[]) {
  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
    ],
  });

  return response.choices[0]?.message?.content || 'No response';
}