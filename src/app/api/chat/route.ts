import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { animals } from '@/data/animals';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages, animalId } = await req.json();

  const animal = animals.find((a) => a.id === animalId);

  if (!animal) {
    return new Response('Animal not found', { status: 404 });
  }

  if (!process.env.OPENAI_API_KEY) {
    // Mock response for demo purposes
    const mockResponses = [
      `こんにちは！わたしは${animal.name}だ${animal.systemPrompt.includes('ワン') ? 'ワン' : animal.systemPrompt.includes('にゃ') ? 'にゃ' : 'よ'}！`,
      `いっしょにあそぼう${animal.systemPrompt.includes('ワン') ? 'ワン' : animal.systemPrompt.includes('にゃ') ? 'にゃ' : 'ね'}！`,
      `きょうはいい天気だ${animal.systemPrompt.includes('ワン') ? 'ワン' : animal.systemPrompt.includes('にゃ') ? 'にゃ' : 'ね'}〜`,
    ];
    const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];

    // Create a simple stream for the mock response
    const stream = new ReadableStream({
      start(controller) {
        // Data Stream Protocol: 0:{JSON string of text}\n
        // Actually simpler: 0:"text"\n
        controller.enqueue(`0:${JSON.stringify(randomResponse)}\n`);
        controller.close();
      },
    });

    return new Response(stream, {
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Vercel-AI-Data-Stream': 'v1' },
    });
  }

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: animal.systemPrompt,
    messages,
  });

  return result.toTextStreamResponse();
}
