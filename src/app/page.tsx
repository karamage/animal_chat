'use client';

import { useState } from 'react';
import { AnimalSelector } from '@/components/AnimalSelector';
import { ChatInterface } from '@/components/ChatInterface';
import { Animal } from '@/data/animals';

export default function Home() {
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  if (selectedAnimal) {
    return (
      <ChatInterface
        animal={selectedAnimal}
        onBack={() => setSelectedAnimal(null)}
      />
    );
  }

  return (
    <AnimalSelector onSelect={setSelectedAnimal} />
  );
}
