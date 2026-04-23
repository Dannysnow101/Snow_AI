import { NextRequest, NextResponse } from 'next/server';
import { generateImage } from '@/services/imageGen';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'No prompt provided' }, { status: 400 });
    }

    const imageUrl = await generateImage(prompt);

    return NextResponse.json({ imageUrl });
  } catch (error) {
    console.error('Image API Error:', error);
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}