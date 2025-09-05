'use client';

import { useState } from 'react';

interface ActionButtonsProps {
  onGenerate: () => void;
  onMint: () => void;
  isGenerating?: boolean;
  isMinting?: boolean;
  canGenerate?: boolean;
  canMint?: boolean;
}

export function ActionButtons({
  onGenerate,
  onMint,
  isGenerating = false,
  isMinting = false,
  canGenerate = false,
  canMint = false,
}: ActionButtonsProps) {
  return (
    <div className="flex gap-4 justify-center">
      <button
        onClick={onGenerate}
        disabled={!canGenerate || isGenerating}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isGenerating ? 'Generating...' : 'Generate'}
      </button>
      
      <button
        onClick={onMint}
        disabled={!canMint || isMinting}
        className="btn-accent disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isMinting ? 'Minting...' : 'Mint'}
      </button>
    </div>
  );
}
