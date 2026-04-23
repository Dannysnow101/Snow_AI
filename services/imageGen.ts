export async function generateImage(prompt: string): Promise<string> {
  const response = await fetch('https://api.together.xyz/v1/images/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.TOGETHER_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'black-forest-labs/FLUX.1-schnell-Free',
      prompt,
      width: 512,
      height: 512,
      n: 1,
    }),
  });

  const data = await response.json();
  console.log('Together API Response:', JSON.stringify(data));

  if (!response.ok) {
    throw new Error(data.error?.message || 'Failed to generate image');
  }

  return data.data[0].url;
}