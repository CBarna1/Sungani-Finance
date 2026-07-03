import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Sungani - Keep Your Money',
  description: 'Smart money management for Zambia',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
