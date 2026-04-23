'use client';

import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { coldarkDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  language: string;
  code: string;
}

export default function CodeBlock({ language, code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className='relative rounded-lg overflow-hidden my-2 border border-slate-700/50'>
      <div className='flex items-center justify-between px-4 py-2 bg-[#0f172a] border-b border-slate-700/50'>
        <span className='text-xs text-slate-400'>{language}</span>
        <button
          onClick={handleCopy}
          className='flex items-center gap-1 text-xs text-slate-400 hover:text-white transition'
        >
          {copied ? (
            <>
              <Check className='h-3.5 w-3.5 text-green-400' />
              <span className='text-green-400'>Copied!</span>
            </>
          ) : (
            <>
              <Copy className='h-3.5 w-3.5' />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={coldarkDark}
        customStyle={{
          margin: 0,
          padding: '16px',
          background: '#1e293b',
          fontSize: '13px',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}