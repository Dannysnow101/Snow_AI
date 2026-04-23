'use client';

import { Snowflake } from 'lucide-react';

export default function LoadingDots() {
  return (
    <div className='flex items-center gap-3'>
      <div className='flex items-center justify-center h-8 w-8 rounded-full bg-slate-700'>
        <Snowflake className='h-4 w-4 text-blue-400 animate-spin' />
      </div>
      <div className='flex items-center gap-2 px-4 py-3 rounded-2xl rounded-tl-none bg-[#1e293b] border border-slate-700/50'>
        <Snowflake className='h-3 w-3 text-blue-400 animate-spin' />
        <Snowflake className='h-3 w-3 text-blue-300 animate-spin [animation-delay:150ms]' />
        <Snowflake className='h-3 w-3 text-blue-200 animate-spin [animation-delay:300ms]' />
      </div>
    </div>
  );
}