import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) | शुभमंगल वधू वर सुचक केंद्र',
  description: 'विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) - शुभमंगल वधू वर सुचक केंद्र (रजिस्टर नंबर 42242). समाजातील वधू-वरांसाठी विश्वासार्ह आणि विनामूल्य विवाह परिचय सेवा.',
  openGraph: {
    title: 'विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) | शुभमंगल वधू वर सुचक केंद्र',
    description: 'रजिस्टर नंबर 42242 • समाजातील वधू-वरांसाठी विश्वासार्ह आणि विनामूल्य विवाह परिचय सेवा',
    type: 'website',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="mr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Marcellus&family=Mukta:wght@300;400;500;600;700;800&family=Noto+Sans+Devanagari:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#FAF7F2] text-[#1E1B18] antialiased selection:bg-[#C5A059]/20 selection:text-[#320A12]"
      >
        {children}
      </body>
    </html>
  );
}


