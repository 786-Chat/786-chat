import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: '786 Journey Coffee',
  description: 'A warm cup for every journey. Ethically sourced coffee, roasted with care.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col">
        {children}
      <script src="/786-visual-editor.js" defer></script></body>
    </html>
  );
}