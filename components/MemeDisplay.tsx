'use client';

import { useState } from 'react';
import Image from 'next/image';

interface MemeDisplayProps {
  prompt?: string;
  imageUrl?: string;
  isLoading?: boolean;
  generatedText?: string;
}

export function MemeDisplay({ prompt, imageUrl, isLoading, generatedText }: MemeDisplayProps) {
  if (isLoading) {
    return (
      <div className="meme-display">
        <div className="animate-pulse">
          <div className="w-full h-48 bg-gray-300 rounded-lg mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (!prompt && !imageUrl) {
    return (
      <div className="meme-display">
        <p className="text-white text-lg mb-4">
          Generate your first meme by entering text above!
        </p>
        <div className="w-full h-48 bg-gray-600 bg-opacity-50 rounded-lg flex items-center justify-center">
          <p className="text-gray-300">Your meme will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="meme-display">
      <p className="text-white text-sm mb-4">
        Generated your meme! Here's your AI-created meme:
      </p>
      
      {imageUrl ? (
        <div className="relative w-full h-48 mb-4">
          <Image
            src={imageUrl}
            alt="Generated meme"
            fill
            className="object-cover rounded-lg"
          />
        </div>
      ) : (
        <div className="w-full h-48 bg-white rounded-lg p-4 mb-4 flex items-center justify-center">
          <p className="text-gray-800 text-center font-medium">
            {generatedText || prompt}
          </p>
        </div>
      )}
    </div>
  );
}
