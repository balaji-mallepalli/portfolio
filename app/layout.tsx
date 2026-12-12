import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/providers/Providers';

export const viewport: Viewport = {
  themeColor: '#0e0f11',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  // Makes the auto-generated share image URL absolute (app/opengraph-image.jpg).
  metadataBase: new URL('https://balaji-mallepalli.vercel.app'),
  title: 'Balaji Mallepalli | AI/ML Engineer & Full-Stack Developer',
  description:
    'AI/ML engineer and full-stack developer. B.Tech CSE (AI & ML) at SRM University AP, building machine learning models and the web apps around them with Python and the MERN stack.',
  keywords: [
    'Balaji Mallepalli',
    'AI Engineer',
    'ML Engineer',
    'Full-Stack Developer',
    'Python',
    'React',
    'TensorFlow',
    'MERN Stack',
    'Portfolio',
  ],
  authors: [{ name: 'Balaji Mallepalli' }],
  creator: 'Balaji Mallepalli',
  publisher: 'Balaji Mallepalli',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://balaji-mallepalli.vercel.app',
    title: 'Balaji Mallepalli | AI/ML Engineer & Full-Stack Developer',
    description:
      'B.Tech CSE (AI & ML) at SRM University AP, building machine learning models and full-stack apps.',
    siteName: 'Balaji Mallepalli Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Balaji Mallepalli | AI/ML Engineer',
    description: 'Machine learning models and the full-stack apps around them.',
  },
  // Icons and the share image come from app/icon.svg, app/apple-icon.png and
  // app/opengraph-image.jpg (regenerate with scripts/generate-icons.ts).
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-ui antialiased bg-page text-fg">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}