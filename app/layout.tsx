import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fiche Prépa — Générateur de fiches de préparation',
  description:
    'Générez des fiches de préparation de cours professionnelles grâce à l\'intelligence artificielle.',
  keywords: ['fiche prépa', 'préparation de cours', 'enseignement', 'pédagogie', 'IA'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
