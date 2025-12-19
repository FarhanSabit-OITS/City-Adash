import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'City-Adash',
  description: 'Next.js App with BFF, NextAuth, Tailwind + shadcn, strict TS/ESLint',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
