import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rishikesh Explorer — 360°, 3D Satellite, Real Video & Reviews',
  description:
    'Explore Rishikesh adventure activities (Bungee Jumping, River Rafting, Giant Swing, Zipline, Flying Fox, Paramotoring) and iconic ghats with 360° panoramas, 3D satellite maps, top-down aerial routes, real video, and verified reviews.',
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var saved = localStorage.getItem('rishikesh-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = saved ? saved === 'dark' : prefersDark;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
        {children}
        <Script id="rishikesh-theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </body>
    </html>
  );
}
