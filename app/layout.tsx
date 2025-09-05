import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MemeMintr - AI-Powered Meme Creation & NFT Minting',
  description: 'Craft and mint AI-powered memes, own your creations on Base.',
  keywords: ['memes', 'AI', 'NFT', 'Base', 'blockchain', 'crypto'],
  authors: [{ name: 'MemeMintr Team' }],
  openGraph: {
    title: 'MemeMintr',
    description: 'Craft and mint AI-powered memes, own your creations on Base.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
