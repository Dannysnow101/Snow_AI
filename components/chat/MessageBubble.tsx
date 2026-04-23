'use client';

import { useState } from 'react';
import { Message } from '@/types/chat';
import { Bot, User, Copy, Check } from 'lucide-react';
import MarkdownRenderer from '../ui/MarkdownRenderer';
import ImagePreview from '../ui/ImagePreview';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`group flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      <div
        className={`flex items-center justify-center h-8 w-8 rounded-full shrink-0 ${
          isUser ? 'bg-blue-500' : 'bg-slate-700'
        }`}
      >
        {isUser ? (
          <User className='h-4 w-4 text-white' />
        ) : (
          <Bot className='h-4 w-4 text-blue-400' />
        )}
      </div>

      <div className='flex flex-col gap-1 max-w-[75%]'>
        <div
          className={`${
            message.type === 'image'
              ? ''
              : `px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                  isUser
                    ? 'bg-blue-500 text-white rounded-tr-none'
                    : 'bg-[#1e293b] text-slate-200 rounded-tl-none border border-slate-700/50'
                }`
          }`}
        >
          {message.type === 'image' ? (
            <ImagePreview url={message.content} prompt='Generated Image' />
          ) : isUser ? (
            message.content
          ) : (
            <MarkdownRenderer content={message.content} />
          )}
        </div>

        {!isUser && message.type !== 'image' && (
          <button
            onClick={handleCopy}
            className='flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 opacity-0 group-hover:opacity-100 transition w-fit'
          >
            {copied ? (
              <>
                <Check className='h-3 w-3 text-green-400' />
                <span className='text-green-400'>Copied!</span>
              </>
            ) : (
              <>
                <Copy className='h-3 w-3' />
                <span>Copy response</span>
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}