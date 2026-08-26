'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Send,
  Copy,
  Check,
  Upload,
  AlertCircle,
  Phone,
  MessageCircle,
  ShieldCheck,
  User,
  GraduationCap,
  Home,
  Heart,
  PhoneCall,
  UserCheck,
  Sparkles,
  Info,
  X,
  FileText,
} from 'lucide-react';

interface Representative {
  id: string;
  name: string;
  phone: string;
  phoneRaw: string;
  isPrimary?: boolean;
}

const REPRESENTATIVES: Representative[] = [
  {
    id: 'shubhangi-palkar',
    name: 'सौ. शुभांगी पालकर',
    phone: '9764827564',
    phoneRaw: '919764827564',
    isPrimary: true,
  },
  {
    id: 'dnyaneshwar-patankar',
    name: 'श्री. ज्ञानेश्वर पाटणकर',
    phone: '9421015818',
    phoneRaw: '919421015818',
  },
  {
    id: 'pandurang-pandit',
    name: 'श्री. पांडुरंग पंडित',
    phone: '9422308422',
    phoneRaw: '919422308422',
  },
  {
    id: 'ashok-patankar',
    name: 'श्री. अशोक पाटणकर',
    phone: '9822295393',
    phoneRaw: '919822295393',
  },
];

export default function RegistrationPage() {
  // Form State
  const [formData, setFormData] = useState({
    // 01 - वैयक्तिक माहिती
    profileType: 'वर', // वर / वधू
    fullName: '',
    dob: '',
    birthTime: '',
    birthPlace: '',
    height: '',
    gotra: '',
    raas: '',

    // 02 - शिक्षण व व्यवसाय
    education: '',
    occupation: '',
    income: '',

    // 03 - कुटुंबाची माहिती
    parentsName: '',
    familyAddress: '',
    maternalUncleName: '',
    maternalUncleAddress: '',

    // 04 - अपेक्षा
    expectations: '',

    // 05 - संपर्क
    contactNumber: '',

    // 06 - माहिती देणारी व्यक्ती
    informantName: '',
    informantRelation: '',
    informantPhone: '',
  });

  // Selected Representative for WhatsApp
  const [selectedRep, setSelectedRep] = useState<string>(REPRESENTATIVES[0].phoneRaw);

  // Photo State
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  // Status & Feedback
  const [copySuccess, setCopySuccess] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSubmittedUrl, setLastSubmittedUrl] = useState<string | null>(null);

  // Form Field Change Handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (validationError) setValidationError(null);
  };

  // Photo Upload Handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size <= 5MB
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('फोटोचा आकार 5 MB पेक्षा कमी असावा.');
      return;
    }

    // Check file type
    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      setPhotoError('केवळ JPG, JPEG किंवा PNG फॉरमॅट स्वीकारले जातील.');
      return;
    }

    setSelectedPhoto(file);
    const url = URL.createObjectURL(file);
    setPhotoPreviewUrl(url);
  };

  const removePhoto = () => {
    setSelectedPhoto(null);
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
      setPhotoPreviewUrl(null);
    }
  };

  // Generate Clean Marathi WhatsApp Biodata Text
  const generateMarathiMessage = () => {
    const text = `॥ श्री विश्वकर्मणे नमः ॥
*विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे)*
*शुभमंगल वधू वर सुचक केंद्र (रजि. नं. 42242)*
-----------------------------------
*वधू / वर नोंदणी अर्ज:*

*१. वैयक्तिक माहिती:*
• स्थळ: *${formData.profileType}*
• नाव: *${formData.fullName || '-'}*
• जन्म दिनांक: ${formData.dob || '-'}
• जन्मवेळ: ${formData.birthTime || '-'}
• जन्म ठिकाण: ${formData.birthPlace || '-'}
• उंची: ${formData.height || '-'}
• गोत्र: ${formData.gotra || '-'}
• रास: ${formData.raas || '-'}

*२. शिक्षण व व्यवसाय:*
• शिक्षण: ${formData.education || '-'}
• व्यवसाय/नोकरी: ${formData.occupation || '-'}
• मासिक प्राप्ती: ${formData.income || '-'}

*३. कुटुंबाची माहिती:*
• पालकांचे नाव: ${formData.parentsName || '-'}
• पत्ता: ${formData.familyAddress || '-'}
• मामाचे नाव: ${formData.maternalUncleName || '-'}
• मामाचा पत्ता: ${formData.maternalUncleAddress || '-'}

*४. वधू / वर अपेक्षा:*
${formData.expectations || 'काही नाही'}

*५. संपर्क:*
• फोन नंबर: *${formData.contactNumber || '-'}*

*६. माहिती देणारी व्यक्ती:*
• नाव: ${formData.informantName || '-'}
• नाते: ${formData.informantRelation || '-'}
• फोन: ${formData.informantPhone || '-'}
-----------------------------------
(टीप: फॉर्म सोबत वधू / वरांचा एक स्पष्ट फोटो संलग्न करत आहे.)`;

    return text;
  };

  // Copy Formatted Text to Clipboard
  const handleCopyText = async () => {
    const text = generateMarathiMessage();
    try {
      await navigator.clipboard.writeText(text);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 3000);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  // Submit via WhatsApp and Save to Backend API
  const handleWhatsAppSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setValidationError('कृपया वधू / वरांचे पूर्ण नाव भरा.');
      window.scrollTo({ top: 400, behavior: 'smooth' });
      return;
    }

    if (!formData.contactNumber.trim()) {
      setValidationError('कृपया संपर्क फोन नंबर भरा.');
      return;
    }

    setIsSubmitting(true);

    // Save to backend API
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateType: formData.profileType || 'वधू',
          name: formData.fullName,
          dob: formData.dob,
          tob: formData.birthTime,
          pob: formData.birthPlace,
          height: formData.height,
          gotra: formData.gotra,
          rashi: formData.raas,
          education: formData.education,
          profession: formData.occupation,
          income: formData.income,
          parentsName: formData.parentsName,
          address: formData.familyAddress,
          maternalUncleName: formData.maternalUncleName,
          maternalUncleAddress: formData.maternalUncleAddress,
          expectations: formData.expectations,
          contactPhone: formData.contactNumber,
          informantName: formData.informantName,
          informantRelation: formData.informantRelation,
          informantPhone: formData.informantPhone,
          photoDataUrl: photoPreviewUrl,
        }),
      });
    } catch (err) {
      console.error('Backend save error:', err);
    }

    const message = generateMarathiMessage();
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${selectedRep}?text=${encodedMessage}`;
    setLastSubmittedUrl(whatsappUrl);

    // Auto copy text as helpful backup
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(message).catch(() => {});
    }

    // Open WhatsApp directly
    try {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    } catch {
      window.location.href = whatsappUrl;
    }

    setTimeout(() => {
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B18] flex flex-col selection:bg-[#C5A059]/20 selection:text-[#320A12]">
      {/* Sticky Header with ONLY 2 Nav Links */}
      <Header />

      <main id="registration-main" className="flex-grow pt-24 pb-20">
        {/* =========================================================================
            REGISTRATION PAGE HERO
            ========================================================================= */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#320A12] font-devanagari tracking-tight">
            वधू-वर नोंदणी
          </h1>

          <p className="text-xl sm:text-2xl text-[#480F1B] font-medium font-accent mt-2">
            शुभमंगल वधू वर सुचक केंद्र
          </p>

          <p className="text-sm sm:text-base text-stone-600 font-medium mt-1">
            विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे) • रजिस्टर नंबर 42242
          </p>

          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mt-4" />
        </section>



        {/* =========================================================================
            MAIN REGISTRATION FORM (Centered 900-1000px Container)
            ========================================================================= */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {validationError && (
            <div className="mb-6 p-4 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium text-sm">{validationError}</span>
            </div>
          )}

          <form onSubmit={handleWhatsAppSubmit} className="space-y-8">
            {/* Type Selector (वधू किंवा वर) */}
            <div className="bg-[#FAF7F2] p-6 rounded-xl border border-[#C5A059]/30 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-bold text-base sm:text-lg text-[#320A12] font-devanagari">
                नोंदणी प्रकार निवडा:
              </span>
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <label
                  className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-lg border text-center cursor-pointer transition-all ${
                    formData.profileType === 'वर'
                      ? 'bg-[#320A12] text-[#FAF7F2] border-[#320A12] font-bold shadow-sm'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-[#C5A059]'
                  }`}
                >
                  <input
                    type="radio"
                    name="profileType"
                    value="वर"
                    checked={formData.profileType === 'वर'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <span>वर (Groom)</span>
                </label>

                <label
                  className={`flex-1 sm:flex-initial px-6 py-2.5 rounded-lg border text-center cursor-pointer transition-all ${
                    formData.profileType === 'वधू'
                      ? 'bg-[#320A12] text-[#FAF7F2] border-[#320A12] font-bold shadow-sm'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-[#C5A059]'
                  }`}
                >
                  <input
                    type="radio"
                    name="profileType"
                    value="वधू"
                    checked={formData.profileType === 'वधू'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <span>वधू (Bride)</span>
                </label>
              </div>
            </div>

            {/* SECTION 01 — वैयक्तिक माहिती */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  01
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    वैयक्तिक माहिती
                  </h2>
                  <p className="text-xs text-stone-500">
                    वधू किंवा वरांचे प्राथमिक तपशील
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* वधू / वर नाव */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    वधू / वर नाव <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="उदा. राहुल पांडुरंग पाटणकर"
                    required
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* जन्म दिनांक */}
                <div>
                  <label
                    htmlFor="dob"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    जन्म दिनांक
                  </label>
                  <input
                    type="text"
                    id="dob"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    placeholder="उदा. १५/०८/१९९६ (DD/MM/YYYY)"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* जन्मवेळ */}
                <div>
                  <label
                    htmlFor="birthTime"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    जन्मवेळ
                  </label>
                  <input
                    type="text"
                    id="birthTime"
                    name="birthTime"
                    value={formData.birthTime}
                    onChange={handleChange}
                    placeholder="उदा. सकाळी ०८:३० वा."
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* जन्म ठिकाण */}
                <div>
                  <label
                    htmlFor="birthPlace"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    जन्म ठिकाण
                  </label>
                  <input
                    type="text"
                    id="birthPlace"
                    name="birthPlace"
                    value={formData.birthPlace}
                    onChange={handleChange}
                    placeholder="उदा. पुणे"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* उंची */}
                <div>
                  <label
                    htmlFor="height"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    उंची
                  </label>
                  <input
                    type="text"
                    id="height"
                    name="height"
                    value={formData.height}
                    onChange={handleChange}
                    placeholder="उदा. ५ फूट ७ इंच"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* गोत्र */}
                <div>
                  <label
                    htmlFor="gotra"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    गोत्र
                  </label>
                  <input
                    type="text"
                    id="gotra"
                    name="gotra"
                    value={formData.gotra}
                    onChange={handleChange}
                    placeholder="उदा. कश्यप / सानग"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* रास */}
                <div>
                  <label
                    htmlFor="raas"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    रास
                  </label>
                  <input
                    type="text"
                    id="raas"
                    name="raas"
                    value={formData.raas}
                    onChange={handleChange}
                    placeholder="उदा. सिंह / तूळ"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 02 — शिक्षण व व्यवसाय */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  02
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    शिक्षण व व्यवसाय
                  </h2>
                  <p className="text-xs text-stone-500">
                    शैक्षणिक पात्रता व नोकरी/व्यवसाय तपशील
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* शिक्षण */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="education"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    शिक्षण
                  </label>
                  <input
                    type="text"
                    id="education"
                    name="education"
                    value={formData.education}
                    onChange={handleChange}
                    placeholder="उदा. B.E. (Mechanical) / M.Com / Diploma"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* व्यवसाय किंवा नोकरी */}
                <div>
                  <label
                    htmlFor="occupation"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    व्यवसाय किंवा नोकरी
                  </label>
                  <input
                    type="text"
                    id="occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={handleChange}
                    placeholder="उदा. सुवर्णकार व्यवसाय / Software Engineer"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* मासिक प्राप्ती */}
                <div>
                  <label
                    htmlFor="income"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    मासिक प्राप्ती
                  </label>
                  <input
                    type="text"
                    id="income"
                    name="income"
                    value={formData.income}
                    onChange={handleChange}
                    placeholder="उदा. ₹ ७५,०००/- दरमहा"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 03 — कुटुंबाची माहिती */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  03
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    कुटुंबाची माहिती
                  </h2>
                  <p className="text-xs text-stone-500">
                    पालक व आजोळ (मामा) तपशील
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* पालकांचे नाव */}
                <div>
                  <label
                    htmlFor="parentsName"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    पालकांचे नाव
                  </label>
                  <input
                    type="text"
                    id="parentsName"
                    name="parentsName"
                    value={formData.parentsName}
                    onChange={handleChange}
                    placeholder="उदा. श्री. पांडुरंग शामराव पाटणकर"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* पत्ता */}
                <div>
                  <label
                    htmlFor="familyAddress"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    पत्ता
                  </label>
                  <input
                    type="text"
                    id="familyAddress"
                    name="familyAddress"
                    value={formData.familyAddress}
                    onChange={handleChange}
                    placeholder="उदा. सदाशिव पेठ, पुणे - ४११०३०"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* मामाचे नाव */}
                <div>
                  <label
                    htmlFor="maternalUncleName"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    मामाचे नाव
                  </label>
                  <input
                    type="text"
                    id="maternalUncleName"
                    name="maternalUncleName"
                    value={formData.maternalUncleName}
                    onChange={handleChange}
                    placeholder="उदा. श्री. गजानन विठ्ठल पालकर"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                {/* मामाचा पत्ता */}
                <div>
                  <label
                    htmlFor="maternalUncleAddress"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    पत्ता (मामाचा पत्ता)
                  </label>
                  <input
                    type="text"
                    id="maternalUncleAddress"
                    name="maternalUncleAddress"
                    value={formData.maternalUncleAddress}
                    onChange={handleChange}
                    placeholder="उदा. कोल्हापूर / सातारा"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 04 — अपेक्षा */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  04
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    अपेक्षा
                  </h2>
                  <p className="text-xs text-stone-500">
                    अनुकूल जोडीदाराबाबत अपेक्षा
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="expectations"
                  className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                >
                  वधू / वर अपेक्षा
                </label>
                <textarea
                  id="expectations"
                  name="expectations"
                  rows={4}
                  value={formData.expectations}
                  onChange={handleChange}
                  placeholder="उदा. सुशिक्षित, सुसंस्कारी, पदवीधर, कौटुंबिक विचारांची, पुणे/मुंबई परिसरातील प्राधान्य..."
                  className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50 resize-y"
                />
              </div>
            </div>

            {/* SECTION 05 — संपर्क */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  05
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    संपर्क
                  </h2>
                  <p className="text-xs text-stone-500">
                    थेट संपर्कासाठी प्राथमिक मोबाईल नंबर
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contactNumber"
                  className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                >
                  संपर्क फोन नंबर <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  id="contactNumber"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  placeholder="उदा. 98XXXXXXXX"
                  required
                  className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                />
              </div>
            </div>

            {/* SECTION 06 — माहिती देणारी व्यक्ती */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  06
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    माहिती देणारी व्यक्ती
                  </h2>
                  <p className="text-xs text-stone-500">
                    हा अर्ज भरणाऱ्या जबाबदार व्यक्तीचे तपशील
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label
                    htmlFor="informantName"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    वधू / वरांची माहिती देणाऱ्याचे नाव
                  </label>
                  <input
                    type="text"
                    id="informantName"
                    name="informantName"
                    value={formData.informantName}
                    onChange={handleChange}
                    placeholder="उदा. पांडुरंग पाटणकर"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="informantRelation"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    वधू/वरांशी नाते
                  </label>
                  <input
                    type="text"
                    id="informantRelation"
                    name="informantRelation"
                    value={formData.informantRelation}
                    onChange={handleChange}
                    placeholder="उदा. वडील / भाऊ"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="informantPhone"
                    className="block text-sm font-semibold text-[#1E1B18] mb-1 font-devanagari"
                  >
                    माहिती देणाऱ्याचा फोन
                  </label>
                  <input
                    type="tel"
                    id="informantPhone"
                    name="informantPhone"
                    value={formData.informantPhone}
                    onChange={handleChange}
                    placeholder="उदा. 98XXXXXXXX"
                    className="w-full px-4 py-3 rounded-md border border-stone-300 focus:border-[#320A12] focus:ring-1 focus:ring-[#320A12] outline-none text-base bg-[#FAF7F2]/50"
                  />
                </div>
              </div>
            </div>

            {/* SECTION 07 — फोटो अपलोड (अपलोड करणे ऐच्छिक / व्हॉट्सॲपवर पाठवता येईल) */}
            <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
              <div className="flex items-center gap-3 border-b border-[#C5A059]/20 pb-4">
                <div className="w-8 h-8 rounded-full bg-[#320A12] text-[#DFCA95] flex items-center justify-center font-bold text-sm">
                  07
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#320A12] font-devanagari">
                    वधू / वरांचा फोटो
                  </h2>
                  <p className="text-xs text-stone-500">
                    फोटो निवडा किंवा थेट व्हॉट्सॲपवर पाठवा
                  </p>
                </div>
              </div>

              {photoError && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{photoError}</span>
                </div>
              )}

              {photoPreviewUrl ? (
                <div className="relative w-40 h-52 rounded-xl border-2 border-[#C5A059] overflow-hidden group shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoPreviewUrl}
                    alt="वधू/वर फोटो"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 text-white shadow hover:bg-rose-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-stone-300 hover:border-[#C5A059] rounded-xl cursor-pointer bg-[#FAF7F2] hover:bg-[#F4EFE6] transition-colors group">
                  <Upload className="w-10 h-10 text-[#C5A059] mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-semibold text-stone-800">
                    फोटो निवडण्यासाठी येथे क्लिक करा
                  </span>
                  <span className="text-xs text-stone-500 mt-1">
                    (JPG, JPEG, PNG • कमाल आकार: 5MB)
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>

            {/* WHATSAPP REPRESENTATIVE SELECTOR */}
            <div className="bg-[#FAF7F2] p-6 rounded-xl border-2 border-[#C5A059]/40 shadow-sm space-y-4">
              <h3 className="font-bold text-lg text-[#320A12] font-devanagari">
                अर्ज पाठवण्यासाठी समाज प्रतिनिधी निवडा:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {REPRESENTATIVES.map((rep) => (
                  <button
                    key={rep.id}
                    type="button"
                    onClick={() => setSelectedRep(rep.phoneRaw)}
                    className={`p-3.5 rounded-lg border text-left transition-all ${
                      selectedRep === rep.phoneRaw
                        ? 'bg-[#320A12] text-white border-[#C5A059] shadow-md ring-2 ring-[#C5A059]/40'
                        : 'bg-white text-stone-800 border-stone-300 hover:border-[#C5A059]'
                    }`}
                  >
                    <div className="font-bold text-sm">{rep.name}</div>
                    <div className={`text-xs mt-0.5 ${selectedRep === rep.phoneRaw ? 'text-[#DFCA95]' : 'text-stone-500'}`}>
                      {rep.phone}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <button
                type="button"
                onClick={handleCopyText}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 font-semibold text-sm transition-colors shadow-sm"
              >
                <Copy className="w-4 h-4 text-[#C5A059]" />
                <span>{copySuccess ? 'माहिती कॉपी झाली!' : 'माहिती कॉपी करा'}</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-xl bg-[#320A12] hover:bg-[#480F1B] text-[#FAF7F2] font-bold text-base shadow-lg transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#C5A059]" />
                <span>{isSubmitting ? 'सबमिट होत आहे...' : 'सबमिट करा (Submit)'}</span>
              </button>
            </div>
          </form>
        </section>

        {/* SOCIETY REPRESENTATIVES DIRECTORY SECTION */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-[#C5A059]/30 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-[#320A12] font-devanagari border-b border-[#C5A059]/20 pb-3">
              समाज प्रतिनिधी संपर्क यादी
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {REPRESENTATIVES.map((rep) => (
                <div
                  key={rep.id}
                  className="p-4 rounded-lg bg-[#FAF7F2] border border-stone-200 flex flex-col justify-between space-y-3"
                >
                  <div>
                    <h3 className="font-bold text-sm text-[#320A12]">{rep.name}</h3>
                    <p className="text-xs text-stone-600 font-mono mt-0.5">{rep.phone}</p>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                    <a
                      href={`tel:${rep.phone}`}
                      className="flex-1 py-1.5 px-2 rounded bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-semibold text-center transition-colors"
                    >
                      कॉल
                    </a>
                    <a
                      href={`https://wa.me/${rep.phoneRaw}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-1.5 px-2 rounded bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold text-center transition-colors"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}