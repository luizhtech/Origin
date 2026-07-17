import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://devclub.com.br'),
  title: 'ORIGIN — Todo especialista teve uma origem | DevClub',
  description:
    'Aprenda programação com quem já transformou milhares de carreiras. Da primeira linha de código ao primeiro emprego: sua jornada de evolução começa no DevClub.',
  keywords: [
    'DevClub',
    'programação',
    'aprender a programar',
    'curso de programação',
    'primeiro emprego como dev',
    'React',
    'JavaScript',
    'carreira em tecnologia',
  ],
  authors: [{ name: 'DevClub' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    title: 'ORIGIN — Todo especialista teve uma origem',
    description:
      'Aprenda programação com quem já transformou milhares de carreiras. Sua jornada de evolução começa no DevClub.',
    siteName: 'DevClub ORIGIN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ORIGIN — Todo especialista teve uma origem',
    description:
      'Aprenda programação com quem já transformou milhares de carreiras.',
  },
  robots: { index: true, follow: true },
  themeColor: '#0a0a0a',
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${display.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
