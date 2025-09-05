import OpenAI from 'openai';

function getOpenAIClient() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || process.env.OPENROUTER_API_KEY || 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });
}

export async function generateMemeText(prompt: string): Promise<string> {
  try {
    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a meme text generator. Create funny, witty, and engaging meme text based on the user's prompt. Keep it short, punchy, and meme-appropriate. Return only the meme text, nothing else."
        },
        {
          role: "user",
          content: `Create meme text for: ${prompt}`
        }
      ],
      max_tokens: 100,
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content || prompt;
  } catch (error) {
    console.error('Error generating meme text:', error);
    return prompt;
  }
}

export async function generateMemeImage(prompt: string): Promise<string | null> {
  try {
    const openai = getOpenAIClient();
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: `Create a funny meme image for: ${prompt}. Make it colorful, engaging, and meme-style.`,
      n: 1,
      size: "1024x1024",
    });

    return response.data?.[0]?.url || null;
  } catch (error) {
    console.error('Error generating meme image:', error);
    return null;
  }
}
