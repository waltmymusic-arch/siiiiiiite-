import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutImageSlider from '@/components/AboutImageSlider';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Users,
  HeartHandshake,
  Briefcase,
  ChevronDown,
  Building2,
  UserPlus,
  FileText,
  Award,
  BookOpen
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1B18] font-sans selection:bg-[#C5A059]/20 selection:text-[#320A12]">
      {/* Sticky Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* =========================================================================
            SECTION 1: HERO (SAMAJ FIRST IDENTITY)
        ========================================================================= */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#24060C] text-white">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/vishwakarma_hero.jpg"
              alt="विश्वकर्मा भगवान"
              fill
              priority
              className="object-cover object-center opacity-40 filter brightness-95 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#24060C] via-[#24060C]/60 to-transparent" />
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-12 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 backdrop-blur-md text-[#DFCA95] text-xs sm:text-sm font-medium">
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>समाज • परंपरा • एकोपा • सेवा • आधुनिकता</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif text-white tracking-tight leading-tight">
                विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे)
              </h1>
              <p className="text-xl sm:text-2xl text-[#C5A059] font-serif font-medium">
                रजिस्टर नंबर 42242
              </p>
            </div>

            <p className="text-base sm:text-lg text-stone-200 max-w-2xl mx-auto font-normal leading-relaxed">
              परंपरा, एकोपा आणि समाजसेवेच्या माध्यमातून एकत्र येणारा आपला समाज.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md mx-auto sm:max-w-none">
              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#C5A059] text-[#24060C] font-bold text-base hover:bg-[#DFCA95] transition-all shadow-lg shadow-[#C5A059]/20 cursor-pointer"
              >
                <span>समाजाबद्दल जाणून घ्या</span>
                <ChevronDown className="w-5 h-5" />
              </a>

              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium border border-white/25 backdrop-blur-sm transition-all cursor-pointer"
              >
                <span>आमच्या सेवा पहा</span>
                <ArrowRight className="w-5 h-5 text-[#C5A059]" />
              </a>
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 2: ABOUT THE SAMAJ (आमच्याबद्दल — MEDIUM TEXT + SLIDER BELOW)
        ========================================================================= */}
        <section id="about" className="py-20 bg-[#FAF7F2]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            {/* Medium Info Text Content */}
            <div className="space-y-6 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C5A059] tracking-widest uppercase">
                <span className="w-6 h-0.5 bg-[#C5A059]" />
                <span>परिचय व पार्श्वभूमी</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#320A12] leading-tight">
                आमच्याबद्दल
              </h2>

              <p className="text-base sm:text-lg text-stone-800 leading-relaxed font-medium">
                विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) - रजिस्टर नंबर 42242 ही पुणे शहरात व लगतच्या परिसरात राहणाऱ्या सुवर्णकार (सोनार) समाजबांधवांना एकत्र आणणारी अधिकृत व मान्यताप्राप्त सामाजिक संस्था आहे.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-stone-700 text-sm sm:text-base leading-relaxed pt-2">
                <div className="space-y-3 p-5 rounded-xl bg-[#F4EFE6] border border-[#C5A059]/30">
                  <h3 className="font-bold text-[#320A12] text-base font-serif flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#C5A059]" />
                    <span>उद्दिष्टे व सामाजिक बांधिलकी</span>
                  </h3>
                  <p>
                    समाजातील प्रत्येक घटकाचा सर्वांगीण विकास साधणे, सांस्कृतिक परंपरांचे जतन करणे, शैक्षणिक प्रगतीला चालना देणे आणि परस्पर सहकार्याची भावना वृद्धिंगत करणे हे संस्थेचे मुख्य उद्दिष्ट आहे.
                  </p>
                </div>

                <div className="space-y-3 p-5 rounded-xl bg-[#F4EFE6] border border-[#C5A059]/30">
                  <h3 className="font-bold text-[#320A12] text-base font-serif flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#C5A059]" />
                    <span>प्रमुख कार्य व उपक्रम</span>
                  </h3>
                  <p>
                    संस्थेच्या माध्यमातून विनामूल्य शुभमंगल वधू-वर सूचक केंद्र, सभासद नोंदणी अभियान, युवा व महिलांसाठी रोजगार व व्यवसाय मार्गदर्शन तसेच सामूहिक स्नेहसंमेलन व धार्मिक कार्यक्रमांचे आयोजन सातत्याने केले जाते.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-sm flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#C5A059] flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#320A12] text-sm sm:text-base">अधिकृत रजिस्टर संस्था</h4>
                    <p className="text-xs text-stone-500">रजिस्टर नं. 42242 अंतर्गत पारदर्शक काम</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-sm flex items-center gap-3">
                  <Building2 className="w-6 h-6 text-[#C5A059] flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-[#320A12] text-sm sm:text-base">विविध उपक्रम व सुविधा</h4>
                    <p className="text-xs text-stone-500">सभासद, विवाह व रोजगार मार्गदर्शन</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AUTOMATIC IMAGE SLIDER DIRECTLY BELOW THE PASSAGE */}
            <div className="pt-4">
              <div className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-3 text-center sm:text-left">
                📸 समाज छायाचित्रे व कार्यक्रम झलक (Auto Slide)
              </div>
              <AboutImageSlider />
            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 3: SAMAJ SERVICES OVERVIEW (समाजाचे कार्य — 3 MAIN SERVICES)
        ========================================================================= */}
        <section id="services" className="py-20 bg-[#F4EFE6] border-y border-[#C5A059]/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C5A059] tracking-widest uppercase">
                <span className="w-6 h-0.5 bg-[#C5A059]" />
                <span>प्रमुख उपक्रम</span>
                <span className="w-6 h-0.5 bg-[#C5A059]" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-[#320A12]">
                समाजाचे कार्य व सेवा
              </h2>
              <p className="text-base sm:text-lg text-stone-600">
                विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) तर्फे समाजबांधवांसाठी चालवल्या जाणाऱ्या मुख्य सुविधा:
              </p>
            </div>

            {/* 3 Balanced Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* SERVICE 1: सभासद नोंदणी */}
              <div className="bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/30 p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C5A059] tracking-wider uppercase">01</span>
                    <Users className="w-7 h-7 text-[#320A12]" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#320A12]">
                    सभासद नोंदणी
                  </h3>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    समाजाशी जोडण्यासाठी सभासद नोंदणीची सुविधा. समाजाच्या विविध उपक्रमात सहभाग नोंदवण्यासाठी अधिकृत माहिती प्राप्त करा.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200/60">
                  <Link
                    href="/membership"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#320A12] text-[#FAF7F2] font-semibold text-sm hover:bg-[#480F1B] transition-all w-full cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4 text-[#C5A059]" />
                    <span>अधिक माहिती</span>
                  </Link>
                </div>
              </div>


              {/* SERVICE 2: वधू-वर सूचक मंडळ */}
              <div className="bg-[#FAF7F2] rounded-2xl border-2 border-[#C5A059]/60 p-8 shadow-md hover:shadow-lg transition-all flex flex-col justify-between space-y-6 relative">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C5A059] tracking-wider uppercase">02 • विनामूल्य</span>
                    <HeartHandshake className="w-7 h-7 text-[#320A12]" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#320A12]">
                    शुभमंगल वधू वर सुचक केंद्र
                  </h3>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    समाजातील वधू-वरांसाठी विवाह परिचय आणि नोंदणीची विनामूल्य सुविधा. योग्य अनुरूप स्थळे शोधण्यासाठी फॉर्म भरा.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200/60">
                  <Link
                    href="/vadhu-var"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C5A059] text-[#24060C] font-bold text-sm hover:bg-[#DFCA95] transition-all w-full cursor-pointer shadow-sm"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    <span>वधू-वर नोंदणी</span>
                  </Link>
                </div>
              </div>


              {/* SERVICE 3: रोजगार / नोकरी */}
              <div className="bg-[#FAF7F2] rounded-2xl border border-[#C5A059]/30 p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C5A059] tracking-wider uppercase">03</span>
                    <Briefcase className="w-7 h-7 text-[#320A12]" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#320A12]">
                    रोजगार / नोकरी संधी
                  </h3>

                  <p className="text-stone-600 text-sm leading-relaxed">
                    नोकरीच्या शोधात असलेल्या व्यक्तींना Resume सादर करण्याची आणि रोजगार देणाऱ्या व्यक्तींना संधी प्रकाशित करण्याची सुविधा.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200/60">
                  <Link
                    href="/employment"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#320A12] text-[#FAF7F2] font-semibold text-sm hover:bg-[#480F1B] transition-all w-full cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>रोजगार विभाग पहा</span>
                  </Link>
                </div>
              </div>

            </div>

          </div>
        </section>


        {/* =========================================================================
            SECTION 4: FINAL CTA BANNER
        ========================================================================= */}
        <section className="py-16 bg-[#24060C] text-white text-center">
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold font-serif text-white">
              आपल्या समाजाशी जोडलेले रहा
            </h2>
            <p className="text-stone-300 text-base max-w-xl mx-auto">
              समाजाच्या विविध उपक्रम आणि सुविधांची माहिती जाणून घ्या.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/membership"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium border border-white/20 text-sm transition-all cursor-pointer"
              >
                सभासद नोंदणी
              </Link>
              <Link
                href="/vadhu-var"
                className="px-6 py-3 rounded-xl bg-[#C5A059] text-[#24060C] font-bold text-sm hover:bg-[#DFCA95] transition-all shadow-md cursor-pointer"
              >
                वधू-वर सूचक मंडळ
              </Link>
              <Link
                href="/employment"
                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium border border-white/20 text-sm transition-all cursor-pointer"
              >
                रोजगार / नोकरी
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
