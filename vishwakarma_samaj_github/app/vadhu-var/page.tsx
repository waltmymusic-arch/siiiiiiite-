'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Heart,
  Phone,
  MessageSquare,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Copy,
  Send,
  Users
} from 'lucide-react';

interface Representative {
  id: string;
  name: string;
  phone: string;
  phoneRaw: string;
}

const REPRESENTATIVES: Representative[] = [
  { id: '1', name: 'सौ. शुभांगी पालकर', phone: '9764827564', phoneRaw: '919764827564' },
  { id: '2', name: 'श्री. ज्ञानेश्वर पाटणकर', phone: '9421015818', phoneRaw: '919421015818' },
  { id: '3', name: 'श्री. पांडुरंग पंडित', phone: '9422308422', phoneRaw: '919422308422' },
  { id: '4', name: 'श्री. अशोक पाटणकर', phone: '9822295393', phoneRaw: '919822295393' },
];

export default function VadhuVarPage() {
  // Configurable WhatsApp Receiver Number
  const WHATSAPP_RECEIVER_NUMBER = '919764827564';

  // Form State
  const [formData, setFormData] = useState({
    candidateType: 'वधू', // वधू or वर
    name: '',
    dob: '',
    tob: '',
    pob: '',
    height: '',
    gotra: '',
    rashi: '',
    education: '',
    profession: '',
    income: '',
    parentsName: '',
    address: '',
    maternalUncleName: '',
    maternalUncleAddress: '',
    expectations: '',
    contactPhone: '',
    informantName: '',
    informantRelation: '',
    informantPhone: '',
  });

  const [selectedRep, setSelectedRep] = useState<string>(WHATSAPP_RECEIVER_NUMBER);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  // Submit Success Modal/State
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null);
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      setPhotoError('कृपया फक्त JPG, JPEG किंवा PNG स्वरूपातील फोटो निवडा.');
      return;
    }

    // Validate size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('फोटोची साईझ 5MB पेक्षा कमी असावी.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setPhotoPreview(null);
    setPhotoError(null);
  };

  // Save submission to Backend Server API
  const saveToBackend = async () => {
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          photoDataUrl: photoPreview,
        }),
      });
      const data = await response.json();
      return data;
    } catch (err) {
      console.error('Failed to save to backend API:', err);
      return null;
    }
  };

  // Direct Submit Handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!formData.name.trim()) {
      setValidationError('कृपया वधू / वरांचे नाव प्रविष्ट करा.');
      return;
    }

    if (!formData.contactPhone.trim()) {
      setValidationError('कृपया संपर्क फोन नंबर प्रविष्ट करा.');
      return;
    }

    setIsSubmitting(true);

    // Save permanently to server backend
    await saveToBackend();

    setIsSubmitting(false);
    setSubmittedSuccess(true);
  };

  // Generate Formatted Marathi Message for WhatsApp
  const generateMarathiMessage = () => {
    return `*॥ शुभमंगल वधू वर सुचक केंद्र ॥*
*विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे)*
_रजिस्टर नंबर 42242_

*फॉर्म तपशील (${formData.candidateType}):*
---------------------------------------
• *नाव:* ${formData.name || '---'}
• *जन्म दिनांक:* ${formData.dob || '---'}
• *जन्मवेळ:* ${formData.tob || '---'}
• *जन्म ठिकाण:* ${formData.pob || '---'}
• *उंची:* ${formData.height || '---'}
• *गोत्र:* ${formData.gotra || '---'}
• *रास:* ${formData.rashi || '---'}
• *शिक्षण:* ${formData.education || '---'}
• *व्यवसाय / नोकरी:* ${formData.profession || '---'}
• *मासिक प्राप्ती:* ${formData.income || '---'}
• *पालकांचे नाव:* ${formData.parentsName || '---'}
• *पत्ता:* ${formData.address || '---'}
• *मामाचे नाव:* ${formData.maternalUncleName || '---'}
• *मामाचा पत्ता:* ${formData.maternalUncleAddress || '---'}
• *अपेक्षा:* ${formData.expectations || '---'}
• *संपर्क फोन नंबर:* ${formData.contactPhone || '---'}

*माहिती देणाऱ्याचा तपशील:*
• *माहिती देणाऱ्याचे नाव:* ${formData.informantName || '---'}
• *नाते:* ${formData.informantRelation || '---'}
• *फोन नंबर:* ${formData.informantPhone || '---'}

_(टीप: वधू / वरांचा फोटो व्हॉट्सॲप मेसेजसोबत अटॅच करून पाठवावा.)_`;
  };

  // Send via WhatsApp and save to backend
  const handleWhatsAppSubmit = async () => {
    if (!formData.name.trim()) {
      setValidationError('कृपया वधू / वरांचे नाव प्रविष्ट करा.');
      return;
    }

    if (!formData.contactPhone.trim()) {
      setValidationError('कृपया संपर्क फोन नंबर प्रविष्ट करा.');
      return;
    }

    // Save permanently to server backend first
    await saveToBackend();

    const message = generateMarathiMessage();
    const encodedMessage = encodeURIComponent(message);
    const targetPhone = selectedRep || WHATSAPP_RECEIVER_NUMBER;
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCopyText = () => {
    const message = generateMarathiMessage();
    navigator.clipboard.writeText(message);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1B18] font-sans selection:bg-[#C5A059]/20 selection:text-[#320A12]">
      {/* Header */}
      <Header />

      <main className="flex-grow pt-28 pb-20">
        
        {/* Page Hero */}
        <section className="bg-[#24060C] text-white py-14 lg:py-18 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left relative z-10">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#DFCA95] text-xs font-semibold">
                <Heart className="w-4 h-4 text-[#C5A059]" />
                <span>विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे • रजिस्टर नं. 42242)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white">
                शुभमंगल वधू वर सुचक केंद्र
              </h1>
              <p className="text-base sm:text-xl text-[#DFCA95] font-serif font-medium">
                वधू-वरांचे नोंदणी फॉर्म
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-10">
            
            {/* REPRESENTATIVES CONTACT CARDS */}
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#320A12] flex items-center gap-2">
                <Users className="w-6 h-6 text-[#C5A059]" />
                <span>समाज प्रतिनिधी संपर्क</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {REPRESENTATIVES.map((rep) => {
                  const isSelected = selectedRep === rep.phoneRaw;
                  return (
                    <div
                      key={rep.id}
                      onClick={() => setSelectedRep(rep.phoneRaw)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? 'bg-[#320A12] text-white border-[#C5A059] shadow-md ring-2 ring-[#C5A059]/40'
                          : 'bg-white text-stone-800 border-stone-200 hover:border-[#C5A059]'
                      }`}
                    >
                      <div>
                        <h3 className={`font-semibold text-base font-serif ${isSelected ? 'text-white' : 'text-[#320A12]'}`}>
                          {rep.name}
                        </h3>
                        <p className={`text-sm font-mono mt-0.5 ${isSelected ? 'text-[#DFCA95]' : 'text-stone-600'}`}>
                          {rep.phone}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-stone-200/40">
                        <a
                          href={`tel:${rep.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'bg-white/10 hover:bg-white/20 text-white'
                              : 'bg-stone-100 hover:bg-stone-200 text-stone-800'
                          }`}
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>कॉल करा</span>
                        </a>

                        <a
                          href={`https://wa.me/${rep.phoneRaw}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded text-xs font-semibold bg-[#25D366] hover:bg-[#20ba59] text-white transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>


            {/* SUBMISSION SUCCESS MODAL / BANNER */}
            {submittedSuccess ? (
              <div className="bg-white rounded-2xl border-2 border-emerald-500 p-8 sm:p-12 shadow-xl text-center space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif text-[#320A12]">
                    अर्ज यशस्वीरीत्या सबमिट झाला आहे!
                  </h3>
                  <p className="text-stone-600 text-base max-w-lg mx-auto">
                    धन्यवाद! {formData.candidateType} नाव <strong>{formData.name}</strong> यांची माहिती यशस्वीरीत्या नोंदवण्यात आली आहे.
                  </p>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedSuccess(false);
                      setFormData({
                        candidateType: 'वधू',
                        name: '',
                        dob: '',
                        tob: '',
                        pob: '',
                        height: '',
                        gotra: '',
                        rashi: '',
                        education: '',
                        profession: '',
                        income: '',
                        parentsName: '',
                        address: '',
                        maternalUncleName: '',
                        maternalUncleAddress: '',
                        expectations: '',
                        contactPhone: '',
                        informantName: '',
                        informantRelation: '',
                        informantPhone: '',
                      });
                      setPhotoPreview(null);
                    }}
                    className="px-6 py-3 rounded-xl bg-[#320A12] text-[#FAF7F2] font-semibold text-sm hover:bg-[#480F1B] transition-colors"
                  >
                    नवीन अर्ज भरा (New Form)
                  </button>
                </div>
              </div>
            ) : (
              /* THE COMPLETE MATRIMONIAL FORM */
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-[#C5A059]/40 p-6 sm:p-10 shadow-md space-y-8">
                
                <div className="border-b border-stone-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold font-serif text-[#320A12]">
                      वधू / वर माहिती अर्ज
                    </h2>
                    <p className="text-xs text-stone-500 mt-1">
                      सर्व माहिती अचूक भरून खालील बटणावर क्लिक करून पाठवा.
                    </p>
                  </div>

                  {/* Candidate Selector */}
                  <div className="flex items-center gap-2 bg-[#F4EFE6] p-1 rounded-lg border border-[#C5A059]/30">
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, candidateType: 'वधू' }))}
                      className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                        formData.candidateType === 'वधू'
                          ? 'bg-[#320A12] text-[#DFCA95] shadow-sm'
                          : 'text-stone-600 hover:text-[#320A12]'
                      }`}
                    >
                      वधू (Bride)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, candidateType: 'वर' }))}
                      className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${
                        formData.candidateType === 'वर'
                          ? 'bg-[#320A12] text-[#DFCA95] shadow-sm'
                          : 'text-stone-600 hover:text-[#320A12]'
                      }`}
                    >
                      वर (Groom)
                    </button>
                  </div>
                </div>

                {validationError && (
                  <div className="p-4 rounded-xl bg-red-50 text-red-700 text-sm flex items-center gap-2 border border-red-200">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}

                {/* Form Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* 1. वधू / वर नाव */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      {formData.candidateType} नाव (Full Name) *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="उदा. अमित सुरेश सुतार"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 2. जन्म दिनांक */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      जन्म दिनांक (Birth Date)
                    </label>
                    <input
                      type="text"
                      name="dob"
                      value={formData.dob}
                      onChange={handleInputChange}
                      placeholder="उदा. 15/08/1996"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 3. जन्मवेळ */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      जन्मवेळ (Birth Time)
                    </label>
                    <input
                      type="text"
                      name="tob"
                      value={formData.tob}
                      onChange={handleInputChange}
                      placeholder="उदा. सकाळी 10:30"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 4. जन्म ठिकाण */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      जन्म ठिकाण (Birth Place)
                    </label>
                    <input
                      type="text"
                      name="pob"
                      value={formData.pob}
                      onChange={handleInputChange}
                      placeholder="उदा. पुणे"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 5. उंची */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      उंची (Height)
                    </label>
                    <input
                      type="text"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      placeholder="उदा. 5 फूट 8 इंच"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 6. गोत्र */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      गोत्र (Gotra)
                    </label>
                    <input
                      type="text"
                      name="gotra"
                      value={formData.gotra}
                      onChange={handleInputChange}
                      placeholder="उदा. कश्यप"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 7. रास */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      रास (Rashi)
                    </label>
                    <input
                      type="text"
                      name="rashi"
                      value={formData.rashi}
                      onChange={handleInputChange}
                      placeholder="उदा. सिंह"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 8. शिक्षण */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      शिक्षण (Education)
                    </label>
                    <input
                      type="text"
                      name="education"
                      value={formData.education}
                      onChange={handleInputChange}
                      placeholder="उदा. B.Com, BE Computer"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 9. व्यवसाय किंवा नोकरी */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      व्यवसाय किंवा नोकरी (Occupation)
                    </label>
                    <input
                      type="text"
                      name="profession"
                      value={formData.profession}
                      onChange={handleInputChange}
                      placeholder="उदा. सुवर्ण व्यवसाय / IT नोकरी"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 10. मासिक प्राप्ती */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      मासिक प्राप्ती (Monthly Income)
                    </label>
                    <input
                      type="text"
                      name="income"
                      value={formData.income}
                      onChange={handleInputChange}
                      placeholder="उदा. ₹ 50,000"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 11. पालकांचे नाव */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      पालकांचे नाव (Parent's Name)
                    </label>
                    <input
                      type="text"
                      name="parentsName"
                      value={formData.parentsName}
                      onChange={handleInputChange}
                      placeholder="उदा. श्री सुरेश पांडुरंग सुतार"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 12. पत्ता */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-sm font-semibold text-stone-800">
                      पत्ता (Current Address)
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="उदा. शनिवार पेठ, पुणे"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 13. मामाचे नाव */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      मामाचे नाव (Maternal Uncle's Name)
                    </label>
                    <input
                      type="text"
                      name="maternalUncleName"
                      value={formData.maternalUncleName}
                      onChange={handleInputChange}
                      placeholder="उदा. श्री रमेश गणपत पाटणकर"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 14. मामाचा पत्ता */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      मामाचा पत्ता (Uncle's Address)
                    </label>
                    <input
                      type="text"
                      name="maternalUncleAddress"
                      value={formData.maternalUncleAddress}
                      onChange={handleInputChange}
                      placeholder="उदा. कोल्हापूर"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 15. वधू / वर अपेक्षा */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-sm font-semibold text-stone-800">
                      {formData.candidateType} अपेक्षा (Expectations)
                    </label>
                    <textarea
                      rows={3}
                      name="expectations"
                      value={formData.expectations}
                      onChange={handleInputChange}
                      placeholder="उदा. सुशिक्षित, अनुरुप नोकरी/व्यवसाय असलेला मुलगा/मुलगी"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm resize-none"
                    />
                  </div>

                  {/* 16. संपर्क फोन नंबर */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      संपर्क फोन नंबर (Contact Mobile No.) *
                    </label>
                    <input
                      type="tel"
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleInputChange}
                      placeholder="उदा. 9822000000"
                      required
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 17. वधू / वरांची माहिती देणाऱ्याचे नाव */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      माहिती देणाऱ्याचे नाव (Informant Name)
                    </label>
                    <input
                      type="text"
                      name="informantName"
                      value={formData.informantName}
                      onChange={handleInputChange}
                      placeholder="उदा. सुरेश सुतार (वडील)"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 18. वधू / वरांची असलेले नाते */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      वधू/वरांशी नाते (Relation)
                    </label>
                    <input
                      type="text"
                      name="informantRelation"
                      value={formData.informantRelation}
                      onChange={handleInputChange}
                      placeholder="उदा. वडील / भाऊ / नातेवाईक"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                  {/* 19. माहिती देणाऱ्याचा फोन नंबर */}
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-stone-800">
                      माहिती देणाऱ्याचा फोन (Informant Mobile)
                    </label>
                    <input
                      type="tel"
                      name="informantPhone"
                      value={formData.informantPhone}
                      onChange={handleInputChange}
                      placeholder="उदा. 9822000000"
                      className="w-full px-4 py-2.5 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-sm"
                    />
                  </div>

                </div>

                {/* 20. PHOTO UPLOAD SECTION */}
                <div className="border-t border-stone-200 pt-6 space-y-3">
                  <label className="text-sm font-semibold text-stone-800 flex items-center justify-between">
                    <span>वधू / वरांचा फोटो (Photo Upload)</span>
                    <span className="text-xs text-stone-500 font-normal">JPG, JPEG, PNG (कमाल 5MB)</span>
                  </label>

                  {photoError && (
                    <div className="p-3 rounded-lg bg-red-50 text-red-700 text-xs flex items-center gap-2 border border-red-200">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{photoError}</span>
                    </div>
                  )}

                  {photoPreview ? (
                    <div className="relative w-40 h-48 rounded-xl border-2 border-[#C5A059] overflow-hidden group shadow-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photoPreview}
                        alt="वधू/वर फोटो"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={removePhoto}
                        className="absolute top-2 right-2 p-1.5 rounded-full bg-red-600 text-white shadow hover:bg-red-700 transition-colors"
                        title="फोटो काढून टाका"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-stone-300 hover:border-[#C5A059] rounded-xl cursor-pointer bg-[#FAF7F2] hover:bg-[#F4EFE6] transition-colors group">
                      <Upload className="w-8 h-8 text-[#C5A059] mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs sm:text-sm font-medium text-stone-700">
                        फोटो निवडण्यासाठी येथे क्लिक करा
                      </span>
                      <span className="text-[11px] text-stone-400 mt-1">
                        (फॉर्म सोबत एक व्हाट्सअप वर फोटो पाठवणे)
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

                {/* SUBMIT BUTTONS (Standard Direct Submit & WhatsApp Submission) */}
                <div className="border-t border-stone-200 pt-8 flex flex-col sm:flex-row items-center gap-4 justify-between">
                  
                  <button
                    type="button"
                    onClick={handleCopyText}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-800 text-sm font-semibold transition-colors w-full sm:w-auto"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copiedSuccess ? 'कॉपी झाले!' : 'माहिती कॉपी करा'}</span>
                  </button>

                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#320A12] hover:bg-[#480F1B] text-[#FAF7F2] text-sm font-bold shadow-md hover:shadow-lg transition-all w-full sm:w-auto cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-[#C5A059]" />
                      <span>{isSubmitting ? 'सबमिट होत आहे...' : 'सबमिट करा (Submit)'}</span>
                    </button>
                  </div>

                </div>

              </form>
            )}

          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
