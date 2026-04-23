'use client';

import { useState, useEffect } from 'react';
import { Conversation } from '@/types/chat';

const STORAGE_KEY = 'snowai-conversations';

export function useChatHistory() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setConversations(
          parsed.map((c: Conversation) => ({
            ...c,
            createdAt: new Date(c.createdAt),
            messages: c.messages.map((m) => ({
              ...m,
              timestamp: new Date(m.timestamp),
            })),
          }))
        );
      } catch {
        setConversations([]);
      }
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations, loaded]);

  return { conversations, setConversations, loaded };
}