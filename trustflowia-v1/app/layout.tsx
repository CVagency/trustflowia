import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TrustflowIA — Reprenez le contrôle de votre e-réputation',
  description:
    "Plateforme IA de gestion des avis clients. Détectez, contestez et éliminez les faux avis automatiquement. Connecté à Google My Business.",
  keywords: ['avis clients', 'e-reputation', 'google my business', 'IA', 'faux avis'],
  authors: [{ name: 'TrustflowIA' }],
  openGraph: {
    title: 'TrustflowIA — La première IA qui élimine les faux avis',
    description: 'Détectez et contestez automatiquement les avis Google frauduleux.',
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ink-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
