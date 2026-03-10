import './globals.css';

export const metadata = {
  title: 'Okademia | Nowoczesny system do zarządzania żłobkiem i przedszkolem',
  description: 'Okademia — intuicyjny system e-learningowy i zarządzania. Integracja ucznia z nauczycielem oparta na wnikliwej analityce AI wspierającej proces edukacji.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <head>
        {/* Google Fonts for Preset C - Brutalist Signal */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* Global Noise Overlay */}
        <div className="noise-overlay">
          <svg width="100%" height="100%">
            <filter id="noise">
              <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch"/>
            </filter>
            <rect width="100%" height="100%" filter="url(#noise)"/>
          </svg>
        </div>
        {children}
      </body>
    </html>
  );
}
