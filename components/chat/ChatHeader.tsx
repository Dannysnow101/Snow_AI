'use client';

import Image from 'next/image';
import { Plus, PanelLeftClose, PanelLeft } from 'lucide-react';

interface ChatHeaderProps {
  onToggleSidebar: () => void;
  onNewChat: () => void;
  isSidebarOpen: boolean;
}

export default function ChatHeader({ onToggleSidebar, onNewChat, isSidebarOpen }: ChatHeaderProps) {
  return (
    <header className='flex items-center justify-between px-4 py-3 border-b border-slate-700/50 bg-[#0f172a]'>
      <div className='flex items-center gap-3'>
        <button
          onClick={onToggleSidebar}
          className='p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition'
        >
          {isSidebarOpen ? (
            <PanelLeftClose className='h-5 w-5' />
          ) : (
            <PanelLeft className='h-5 w-5' />
          )}
        </button>
        <Image src='/logo.png' alt='SnowAI' width={120} height={40} className='object-contain' />
      </div>
      <button
        onClick={onNewChat}
        className='flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 transition'
      >
        <Plus className='h-4 w-4' />
        New Chat
      </button>
    </header>
  );
}