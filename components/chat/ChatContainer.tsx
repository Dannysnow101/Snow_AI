"use client";

import { useState, useRef, useEffect } from "react";
import { Message, Conversation } from "@/types/chat";
import { useChatHistory } from "@/hooks/useChatHistory";
import ChatHeader from "./ChatHeader";
import ChatSidebar from "./ChatSidebar";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";
import LoadingDots from "../ui/LoadingDots";
import { Snowflake } from "lucide-react";

export default function ChatContainer() {
  const { conversations, setConversations, loaded } = useChatHistory();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConvo = conversations.find((c) => c.id === activeId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConvo?.messages, isLoading]);

  const createNewChat = () => {
    const newConvo: Conversation = {
      id: Date.now().toString(),
      title: "New Chat",
      messages: [],
      createdAt: new Date(),
    };
    setConversations((prev) => [newConvo, ...prev]);
    setActiveId(newConvo.id);
  };

  const handleSend = async (content: string) => {
    let currentId = activeId;

    if (!currentId) {
      const newConvo: Conversation = {
        id: Date.now().toString(),
        title: content.slice(0, 30),
        messages: [],
        createdAt: new Date(),
      };
      setConversations((prev) => [newConvo, ...prev]);
      currentId = newConvo.id;
      setActiveId(currentId);
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
      type: "text",
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === currentId) {
          return {
            ...c,
            title: c.messages.length === 0 ? content.slice(0, 30) : c.title,
            messages: [...c.messages, userMessage],
          };
        }
        return c;
      }),
    );

    setIsLoading(true);

    const imageKeywords = [
      "generate an image",
      "draw",
      "create an image",
      "make an image",
      "generate image",
      "draw me",
      "create a picture",
      "make a picture",
      "/image",
    ];
    const isImageRequest = imageKeywords.some((keyword) =>
      content.toLowerCase().includes(keyword),
    );
    try {
      if (isImageRequest) {
        const prompt = content;

        const res = await fetch("/api/image", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt }),
        });

        const data = await res.json();

        const imageMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.imageUrl || "Failed to generate image ❄️",
          timestamp: new Date(),
          type: "image",
        };

        setConversations((prev) =>
          prev.map((c) => {
            if (c.id === currentId) {
              return { ...c, messages: [...c.messages, imageMessage] };
            }
            return c;
          }),
        );
      } else {
        const currentConvo = conversations.find((c) => c.id === currentId);
        const chatHistory = [
          ...(currentConvo?.messages || []).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          { role: "user", content },
        ];

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: chatHistory }),
        });

        const data = await res.json();

        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.response || "Sorry, something went wrong ❄️",
          timestamp: new Date(),
          type: "text",
        };

        setConversations((prev) =>
          prev.map((c) => {
            if (c.id === currentId) {
              return { ...c, messages: [...c.messages, botMessage] };
            }
            return c;
          }),
        );
      }
    } catch {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Failed to connect to SnowAI. Check your internet connection ❄️",
        timestamp: new Date(),
        type: "text",
      };

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === currentId) {
            return { ...c, messages: [...c.messages, errorMessage] };
          }
          return c;
        }),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const deleteConvo = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(null);
  };

  const renameConvo = (id: string, newTitle: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c)),
    );
  };

  if (!loaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0f172a]">
        <Snowflake className="h-10 w-10 text-blue-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#0f172a]">
      <ChatSidebar
        conversations={conversations}
        activeId={activeId}
        isOpen={sidebarOpen}
        onSelect={(id) => {
          setActiveId(id);
        }}
        onDelete={deleteConvo}
        onRename={renameConvo}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <ChatHeader
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onNewChat={createNewChat}
          isSidebarOpen={sidebarOpen}
        />

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {!activeConvo || activeConvo.messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Snowflake className="h-16 w-16 text-blue-400 mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome to SnowAI ❄️
              </h2>
              <p className="text-slate-400 text-sm">
                Start a conversation or create a new chat
              </p>
            </div>
          ) : (
            activeConvo.messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))
          )}
          {isLoading && <LoadingDots />}
          <div ref={messagesEndRef} />
        </div>

        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </div>
    </div>
  );
}
