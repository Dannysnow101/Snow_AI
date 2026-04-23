'use client';

import { useState } from 'react';
import { Snowflake, MoreHorizontal, Pencil, Trash2, X, Check } from 'lucide-react';
import { Conversation } from '@/types/chat';

interface ChatSidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  isOpen: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, newTitle: string) => void;
  onClose: () => void;
}

export default function ChatSidebar({
  conversations,
  activeId,
  isOpen,
  onSelect,
  onDelete,
  onRename,
  onClose,
}: ChatSidebarProps) {
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  const handleRenameStart = (convo: Conversation) => {
    setRenamingId(convo.id);
    setRenameValue(convo.title);
    setMenuOpenId(null);
  };

  const handleRenameSubmit = (id: string) => {
    if (renameValue.trim()) {
      onRename(id, renameValue.trim());
    }
    setRenamingId(null);
    setRenameValue('');
  };

  return (
    <>
      {isOpen && (
        <div
          className='fixed inset-0 bg-black/50 z-20 lg:hidden'
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:static top-0 left-0 z-30 h-full w-72 bg-[#1e293b] border-r border-slate-700/50 flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className='flex items-center justify-between p-4 border-b border-slate-700/50'>
          <h2 className='text-sm font-semibold text-slate-300'>Chat History</h2>
          <button
            onClick={onClose}
            className='p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition lg:hidden'
          >
            <X className='h-4 w-4' />
          </button>
        </div>

        <div className='flex-1 overflow-y-auto p-3 space-y-1'>
          {conversations.length === 0 ? (
            <p className='text-sm text-slate-500 text-center mt-8'>
              No conversations yet
            </p>
          ) : (
            conversations.map((convo) => (
              <div
                key={convo.id}
                onClick={() => {
                  if (renamingId !== convo.id) onSelect(convo.id);
                }}
                className={`relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg cursor-pointer group transition ${
                  activeId === convo.id
                    ? 'bg-blue-500/20 text-white'
                    : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
                }`}
              >
                <div className='flex items-center gap-2 min-w-0'>
                  <Snowflake className='h-4 w-4 shrink-0 text-blue-400' />
                  {renamingId === convo.id ? (
                    <input
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleRenameSubmit(convo.id);
                      }}
                      autoFocus
                      className='flex-1 bg-slate-700 text-white text-sm px-2 py-1 rounded outline-none border border-blue-500'
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <span className='text-sm truncate'>{convo.title}</span>
                  )}
                </div>

                {renamingId === convo.id ? (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRenameSubmit(convo.id);
                    }}
                    className='p-1 rounded hover:bg-blue-500/20 text-blue-400 transition'
                  >
                    <Check className='h-4 w-4' />
                  </button>
                ) : (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setMenuOpenId(menuOpenId === convo.id ? null : convo.id);
                    }}
                    className='p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-slate-600 transition'
                  >
                    <MoreHorizontal className='h-4 w-4' />
                  </button>
                )}

                {menuOpenId === convo.id && (
                  <div className='absolute right-0 top-10 z-40 w-36 bg-[#0f172a] border border-slate-700 rounded-lg shadow-lg overflow-hidden'>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRenameStart(convo);
                      }}
                      className='flex items-center gap-2 w-full px-3 py-2 text-sm text-slate-300 hover:bg-slate-700/50 hover:text-white transition'
                    >
                      <Pencil className='h-3.5 w-3.5' />
                      Rename
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(convo.id);
                        setMenuOpenId(null);
                      }}
                      className='flex items-center gap-2 w-full px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition'
                    >
                      <Trash2 className='h-3.5 w-3.5' />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className='p-4 border-t border-slate-700/50'>
          <p className='text-xs text-slate-500 text-center'>SnowAI ❄️ by Sowale Daniel</p>
        </div>
      </aside>
    </>
  );
}