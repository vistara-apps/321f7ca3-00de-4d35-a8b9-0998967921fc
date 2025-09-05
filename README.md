# MemeMintr - AI-Powered Meme Creation & NFT Minting

Craft and mint AI-powered memes, own your creations on Base.

## Features

- 🧠 AI-powered meme text generation
- 🎨 Custom meme creation from text prompts
- 🔗 Base blockchain integration via OnchainKit
- 💎 NFT minting capabilities (coming soon)
- 📱 Mobile-first responsive design
- 🚀 Built with Next.js 15 and TypeScript

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys:
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
   - `OPENAI_API_KEY` or `OPENROUTER_API_KEY`: For AI meme generation

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Architecture

### Tech Stack
- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Blockchain:** Base (via OnchainKit)
- **AI:** OpenAI/OpenRouter API
- **Wallet:** MiniKit integration

### Key Components
- `PromptInput`: Text input for meme prompts
- `MemeDisplay`: Shows generated memes
- `ActionButtons`: Generate and mint actions
- `BrainIcon`: Custom brain SVG icon

### API Routes
- `/api/generate-meme`: Generates meme text from prompts

## Deployment

This app is designed to work as a Base Mini App within Farcaster frames or Base Wallet.

## Future Enhancements

- [ ] DALL-E image generation
- [ ] IPFS storage via Pinata
- [ ] Smart contract deployment for NFT minting
- [ ] Social sharing integration
- [ ] Meme template library
- [ ] User meme galleries

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details.
