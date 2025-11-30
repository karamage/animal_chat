'use client';

import { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { Animal } from '@/data/animals';
import { MessageBubble } from './MessageBubble';
import { ArrowLeft, Send } from 'lucide-react';

interface ChatInterfaceProps {
  animal: Animal;
  onBack: () => void;
}

const PRESET_MESSAGES = [
  'こんにちわ',
  'なにしてるの？',
  'いっしょにあそんで',
  'すきなたべものは？',
  'おなまえは？',
  'かわいいね',
];

export function ChatInterface({ animal, onBack }: ChatInterfaceProps) {
  // Select 3 random messages for options
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    shuffleOptions();
  }, []);

  const shuffleOptions = () => {
    const shuffled = [...PRESET_MESSAGES].sort(() => 0.5 - Math.random());
    setOptions(shuffled.slice(0, 3));
  };

  const { messages, append, isLoading } = useChat({
    api: '/api/chat',
    body: {
      animalId: animal.id,
    },
    onFinish: () => {
      shuffleOptions();
    }
  } as any) as any;

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOptionClick = async (text: string) => {
    if (isLoading) return;
    await append({ role: 'user', content: text });
  };

  return (
    <div className={`flex flex-col h-screen ${animal.color.split(' ')[0]}`}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 p-4 sticky top-0 z-10 flex items-center justify-between shadow-sm">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-600" />
        </button>
        <div className="flex items-center gap-2">
          <span className="text-3xl">{animal.emoji}</span>
          <h1 className="text-xl font-bold text-gray-800">{animal.name}</h1>
        </div>
        <div className="w-10" /> {/* Spacer for centering */}
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center mt-10 opacity-60">
            <p className="text-lg">「{animal.name}」とおはなししよう！</p>
          </div>
        )}

        {messages.map((m: any) => (
          <MessageBubble
            key={m.id}
            role={m.role as 'user' | 'assistant'}
            content={m.content}
            animal={animal}
          />
        ))}

        {isLoading && (
          <div className="flex justify-start mb-4">
            <div className="flex-shrink-0 mr-2 flex items-end">
              <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-2xl shadow-sm">
                {animal.emoji}
              </div>
            </div>
            <div className="bg-white px-5 py-3 rounded-2xl rounded-bl-none border-2 border-gray-100 flex items-center gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white/90 border-t border-gray-200 safe-area-pb">
        <div className="grid grid-cols-1 gap-3 max-w-2xl mx-auto">
          {options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionClick(option)}
              disabled={isLoading}
              className="
                w-full py-4 px-6 rounded-2xl 
                bg-blue-500 text-white font-bold text-lg
                hover:bg-blue-600 active:bg-blue-700 active:scale-[0.98]
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all shadow-md flex items-center justify-center gap-2
              "
            >
              <span>{option}</span>
              <Send className="w-5 h-5 opacity-80" />
            </button>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button
            onClick={onBack}
            className="text-gray-400 text-sm underline decoration-gray-300 underline-offset-4"
          >
            おわりにする
          </button>
        </div>
      </div>
    </div>
  );
}
