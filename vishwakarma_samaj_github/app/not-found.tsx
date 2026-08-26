import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF7F2] text-[#1E1B18] px-4">
      <h1 className="text-4xl font-bold font-serif text-[#320A12] mb-2">404</h1>
      <p className="text-lg text-stone-600 mb-6">माफ करा, आपण शोधत असलेले पृष्ठ सापडले नाही.</p>
      <Link
        href="/"
        className="px-6 py-3 rounded-xl bg-[#320A12] text-[#FAF7F2] font-semibold text-sm hover:bg-[#480F1B] transition-colors"
      >
        मुख्यपृष्ठावर जा (Home)
      </Link>
    </div>
  );
}
