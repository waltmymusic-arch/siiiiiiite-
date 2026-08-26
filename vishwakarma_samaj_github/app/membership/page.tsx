import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { UserPlus, ShieldCheck, Info, CheckCircle2, ArrowRight } from 'lucide-react';

export default function MembershipPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1B18] font-sans selection:bg-[#C5A059]/20 selection:text-[#320A12]">
      {/* Header */}
      <Header />

      <main className="flex-grow pt-28 pb-20">
        
        {/* Page Hero */}
        <section className="bg-[#24060C] text-white py-16 lg:py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left relative z-10">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#DFCA95] text-xs font-medium">
                <UserPlus className="w-4 h-4 text-[#C5A059]" />
                <span>विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white">
                सभासद नोंदणी
              </h1>
              <p className="text-base sm:text-lg text-stone-300">
                समाजाशी जोडण्यासाठी सभासद नोंदणीची सुविधा.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="bg-white rounded-2xl border border-[#C5A059]/30 p-8 sm:p-12 shadow-sm space-y-10">
            
            {/* Overview Notice */}
            <div className="p-6 rounded-xl bg-[#F4EFE6] border border-[#C5A059]/40 flex flex-col sm:flex-row items-start gap-4">
              <Info className="w-6 h-6 text-[#C5A059] flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <h3 className="font-semibold text-[#320A12] text-lg">
                  सभासद नोंदणीबाबत माहिती
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) च्या अधिकृत सभासद नोंदणी प्रक्रियेची माहिती आणि अर्ज लवकरात लवकर येथे उपलब्ध करून दिला जाईल.
                </p>
              </div>
            </div>

            {/* Purpose & Benefits of Membership */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-serif text-[#320A12]">
                सभासद होण्याचे महत्त्व व फायदे
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div className="p-5 rounded-xl border border-stone-200 bg-[#FAF7F2] space-y-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-semibold text-[#320A12]">अधिकृत ओळख</h4>
                  <p className="text-xs sm:text-sm text-stone-600">
                    पुणे सुवर्णकार समाजाचे अधिकृत नोंदणीकृत सभासद म्हणून ओळख.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-stone-200 bg-[#FAF7F2] space-y-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-semibold text-[#320A12]">उपक्रमांमध्ये सहभाग</h4>
                  <p className="text-xs sm:text-sm text-stone-600">
                    समाजाद्वारे आयोजित स्नेहसंमेलन, पूजा व विविध कार्यक्रमांत प्रथम प्राधान्य.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-stone-200 bg-[#FAF7F2] space-y-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-semibold text-[#320A12]">माहिती व सूचना पत्रक</h4>
                  <p className="text-xs sm:text-sm text-stone-600">
                    समाजाच्या निर्णयांची, उपक्रमांची व सुविधांची नियमित माहिती.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-stone-200 bg-[#FAF7F2] space-y-2">
                  <CheckCircle2 className="w-5 h-5 text-[#C5A059]" />
                  <h4 className="font-semibold text-[#320A12]">परस्पर सहकार्य</h4>
                  <p className="text-xs sm:text-sm text-stone-600">
                    समाजबांधवांमधील संपर्क, व्यापार व सामाजिक मदत जाळे अधिक मजबूत करणे.
                  </p>
                </div>

              </div>
            </div>

          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
