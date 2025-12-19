import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'City-Adash',
  description: 'Next.js + Express BFF architecture',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
