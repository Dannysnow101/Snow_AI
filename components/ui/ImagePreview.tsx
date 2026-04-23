'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Download, Loader2 } from 'lucide-react';

interface ImagePreviewProps {
  url: string;
  prompt: string;
}

export default function ImagePreview({ url, prompt }: ImagePreviewProps) {
  const [loading, setLoading] = useState(true);

  const handleDownload = async () => {
    const response = await fetch(url);
    const blob = await response.blob();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `snowai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className='relative rounded-xl overflow-hidden border border-slate-700/50 max-w-sm'>
      {loading && (
        <div className='absolute inset-0 flex items-center justify-center bg-[#1e293b]'>
          <Loader2 className='h-6 w-6 text-blue-400 animate-spin' />
        </div>
      )}
      <Image
        src={url}
        alt={prompt}
        width={512}
        height={512}
        className='w-full h-auto'
        onLoad={() => setLoading(false)}
        unoptimized
      />
      <button
        onClick={handleDownload}
        className='absolute top-2 right-2 p-2 rounded-lg bg-black/50 text-white hover:bg-black/70 transition'
      >
        <Download className='h-4 w-4' />
      </button>
    </div>
  );
}