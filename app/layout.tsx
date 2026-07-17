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
  title: 'ORIGIN — An immersive DevClub experience',
  description:
    'ORIGIN: uma experiência imersiva do DevClub. Da primeira linha de código ao primeiro emprego — todo especialista teve uma origem. Sua jornada de evolução começa aqui.',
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
    title: 'ORIGIN — An immersive DevClub experience',
    description:
      'Todo especialista teve uma origem. Sua jornada de evolução começa no DevClub.',
    siteName: 'ORIGIN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ORIGIN — An immersive DevClub experience',
    description:
      'Todo especialista teve uma origem. Sua jornada começa hoje.',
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
