import { Animal } from '@/data/animals';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
  animal?: Animal;
}

export function MessageBubble({ role, content, animal }: MessageBubbleProps) {
  const isUser = role === 'user';

  return (
    <div className={`flex w-full mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && animal && (
        <div className="flex-shrink-0 mr-2 flex items-end">
          <div className="w-10 h-10 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center text-2xl shadow-sm">
            {animal.emoji}
          </div>
        </div>
      )}

      <div
        className={`
          max-w-[80%] px-5 py-3 rounded-2xl text-lg font-medium leading-relaxed
          ${isUser
            ? 'bg-blue-500 text-white rounded-br-none'
            : 'bg-white text-gray-800 border-2 border-gray-100 rounded-bl-none shadow-sm'
          }
        `}
      >
        {content}
      </div>
    </div>
  );
}
