import { NextRequest, NextResponse } from 'next/server';
import { generateMemeText, generateMemeImage } from '@/lib/openai';

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: 'Prompt is required' },
        { status: 400 }
      );
    }

    // Generate meme text
    const generatedText = await generateMemeText(prompt);
    
    // For demo purposes, we'll just return the generated text
    // In production, you would also generate an image using DALL-E
    // const imageUrl = await generateMemeImage(prompt);

    return NextResponse.json({
      success: true,
      generatedText,
      // imageUrl, // Uncomment when implementing image generation
    });
  } catch (error) {
    console.error('Error in generate-meme API:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate meme' },
      { status: 500 }
    );
  }
}
