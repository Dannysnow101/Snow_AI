'use client';

import ReactMarkdown from 'react-markdown';
import CodeBlock from './CodeBlock';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      components={{
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');
          const codeString = String(children).replace(/\n$/, '');

          if (match) {
            return <CodeBlock language={match[1]} code={codeString} />;
          }

          return (
            <code
              className='bg-slate-700/50 text-blue-300 px-1.5 py-0.5 rounded text-sm'
              {...props}
            >
              {children}
            </code>
          );
        },
        p({ children }) {
          return <p className='mb-3 last:mb-0'>{children}</p>;
        },
        h1({ children }) {
          return <h1 className='text-xl font-bold mb-3 text-white'>{children}</h1>;
        },
        h2({ children }) {
          return <h2 className='text-lg font-bold mb-2 text-white'>{children}</h2>;
        },
        h3({ children }) {
          return <h3 className='text-base font-bold mb-2 text-white'>{children}</h3>;
        },
        ul({ children }) {
          return <ul className='list-disc list-inside mb-3 space-y-1'>{children}</ul>;
        },
        ol({ children }) {
          return <ol className='list-decimal list-inside mb-3 space-y-1'>{children}</ol>;
        },
        li({ children }) {
          return <li className='text-slate-200'>{children}</li>;
        },
        strong({ children }) {
          return <strong className='font-bold text-white'>{children}</strong>;
        },
        a({ href, children }) {
          return (
            <a
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              className='text-blue-400 hover:underline'
            >
              {children}
            </a>
          );
        },
        blockquote({ children }) {
          return (
            <blockquote className='border-l-4 border-blue-500 pl-4 my-3 text-slate-300 italic'>
              {children}
            </blockquote>
          );
        },
        table({ children }) {
          return (
            <div className='overflow-x-auto my-3'>
              <table className='w-full border-collapse border border-slate-700'>
                {children}
              </table>
            </div>
          );
        },
        th({ children }) {
          return (
            <th className='border border-slate-700 bg-slate-800 px-3 py-2 text-left text-sm font-semibold text-white'>
              {children}
            </th>
          );
        },
        td({ children }) {
          return (
            <td className='border border-slate-700 px-3 py-2 text-sm text-slate-300'>
              {children}
            </td>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}