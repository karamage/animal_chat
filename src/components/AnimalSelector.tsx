import { animals, Animal } from '@/data/animals';

interface AnimalSelectorProps {
  onSelect: (animal: Animal) => void;
}

export function AnimalSelector({ onSelect }: AnimalSelectorProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-green-50">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 text-green-800 text-center">
        だれとおはなしする？
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl w-full">
        {animals.map((animal) => (
          <button
            key={animal.id}
            onClick={() => onSelect(animal)}
            className={`
              ${animal.color}
              flex flex-col items-center justify-center
              p-6 rounded-3xl border-b-4 active:border-b-0 active:translate-y-1
              transition-all duration-200 shadow-lg hover:shadow-xl
              aspect-square
            `}
          >
            <span className="text-6xl md:text-7xl mb-4 transform hover:scale-110 transition-transform">
              {animal.emoji}
            </span>
            <span className="text-xl md:text-2xl font-bold">
              {animal.name}
            </span>
            <span className="text-sm mt-2 opacity-80">
              {animal.personality}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
