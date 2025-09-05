export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
}

export interface Meme {
  memeId: string;
  prompt: string;
  imageUrl?: string;
  ownerId: string;
  nftContractAddress?: string;
  tokenId?: string;
  generatedText?: string;
}

export interface MemeGenerationResponse {
  success: boolean;
  imageUrl?: string;
  generatedText?: string;
  error?: string;
}

export interface MintResponse {
  success: boolean;
  transactionHash?: string;
  tokenId?: string;
  error?: string;
}
