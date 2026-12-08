import { Toaster } from '@/components/ui/sonner';
import { cn } from '@/lib/utils';
import { Analytics } from '@vercel/analytics/react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Karan Ghorpade (PythosX) | Portfolio',
  description:
    'Developer portfolio of Karan Dnyandeo Ghorpade (PythosX) — B.Tech Computer Engineering student.',
  keywords: [
    'Karan Ghorpade',
    'PythosX',
    'Portfolio',
    'AI Developer',
    'Python',
    'JavaScript',
    'Next.js',
  ],
  authors: [
    {
      name: 'Karan Dnyandeo Ghorpade',
      url: 'https://github.com/PythosX',
    },
  ],
  creator: 'Karan Dnyandeo Ghorpade',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Karan Ghorpade (PythosX) | Portfolio',
    description:
      'Developer portfolio of Karan Dnyandeo Ghorpade (PythosX).',
    siteName: 'Karan Ghorpade Portfolio',
  },
  icons: {
    icon: [{ url: '/profile.png', sizes: 'any' }],
    shortcut: '/profile.png',
    apple: '/profile.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
        />
        <link rel="icon" href="/profile.png" sizes="any" />
      </head>
      <body
        className={cn(
          'bg-background min-h-screen font-sans antialiased',
          inter.variable
        )}
      >
        <main className="flex min-h-screen flex-col">{children}</main>
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
