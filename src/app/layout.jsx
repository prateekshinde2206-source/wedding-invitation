import './globals.css';
import { COUPLE } from '@/data/names';

export const metadata = {
  title: `${COUPLE.groomEnglish} & ${COUPLE.brideEnglish} — ${COUPLE.shubhVivah}`,
  description: `You are cordially invited to celebrate the wedding of ${COUPLE.groomEnglish} & ${COUPLE.brideEnglish} in ${COUPLE.city}.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="preload"
          href="/fonts/Amita-Bold.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-[#FAF2E1] text-[#3A2508] antialiased overflow-x-clip selection:bg-[#B58014]/20 selection:text-[#6B0F1A]">
        {children}
      </body>
    </html>
  );
}
