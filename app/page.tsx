'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name } from '@coinbase/onchainkit/identity';
import { BrainIcon } from '@/components/BrainIcon';
import { PromptInput } from '@/components/PromptInput';
import { MemeDisplay } from '@/components/MemeDisplay';
import { ActionButtons } from '@/components/ActionButtons';
import type { MemeGenerationResponse } from '@/lib/types';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [prompt, setPrompt] = useState('');
  const [generatedMeme, setGeneratedMeme] = useState<{
    text?: string;
    imageUrl?: string;
  }>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [isMinting, setIsMinting] = useState(false);

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleGenerateMeme = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-meme', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      const data: MemeGenerationResponse = await response.json();
      
      if (data.success) {
        setGeneratedMeme({
          text: data.generatedText,
          imageUrl: data.imageUrl,
        });
      } else {
        console.error('Failed to generate meme:', data.error);
      }
    } catch (error) {
      console.error('Error generating meme:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleMintMeme = async () => {
    if (!generatedMeme.text && !generatedMeme.imageUrl) return;

    setIsMinting(true);
    try {
      // TODO: Implement minting logic with Base blockchain
      // This would involve:
      // 1. Upload to IPFS via Pinata
      // 2. Create NFT metadata
      // 3. Call smart contract to mint NFT
      
      // For now, simulate minting
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Meme minted successfully! (Demo)');
    } catch (error) {
      console.error('Error minting meme:', error);
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <BrainIcon className="w-16 h-16 mx-auto text-white" />
          <h1 className="text-3xl font-bold text-white">
            Enter your meme text
          </h1>
        </div>

        {/* Wallet Connection */}
        <div className="flex justify-center">
          <Wallet>
            <ConnectWallet>
              <Name />
            </ConnectWallet>
          </Wallet>
        </div>

        {/* Prompt Input */}
        <PromptInput
          onPromptChange={setPrompt}
          disabled={isGenerating}
        />

        {/* Meme Display */}
        <MemeDisplay
          prompt={prompt}
          imageUrl={generatedMeme.imageUrl}
          generatedText={generatedMeme.text}
          isLoading={isGenerating}
        />

        {/* Action Buttons */}
        <ActionButtons
          onGenerate={handleGenerateMeme}
          onMint={handleMintMeme}
          isGenerating={isGenerating}
          isMinting={isMinting}
          canGenerate={prompt.trim().length > 0}
          canMint={!!(generatedMeme.text || generatedMeme.imageUrl)}
        />

        {/* Footer */}
        <div className="text-center text-white text-sm opacity-75">
          <p>Craft and mint AI-powered memes on Base</p>
        </div>
      </div>
    </div>
  );
}
