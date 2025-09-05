'use client';

import { useState } from 'react';
import { User } from 'lucide-react';

interface PromptInputProps {
  onPromptChange: (prompt: string) => void;
  disabled?: boolean;
}

export function PromptInput({ onPromptChange, disabled = false }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPrompt(value);
    onPromptChange(value);
  };

  return (
    <div className="relative w-full max-w-2xl">
      <input
        type="text"
        value={prompt}
        onChange={handleChange}
        placeholder="Enter your meme text"
        disabled={disabled}
        className="input-field pr-12"
      />
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <User className="w-5 h-5 text-gray-600" />
      </div>
    </div>
  );
}
