'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import {
  Briefcase,
  UserCheck,
  Building,
  FileText,
  Send,
  ArrowRight,
  CheckCircle,
  Upload,
  X,
  AlertCircle,
  CheckCircle2,
  Phone
} from 'lucide-react';

export default function EmploymentPage() {
  // Candidate Resume Modal State
  const [candidateModalOpen, setCandidateModalOpen] = useState(false);
  const [candidateForm, setCandidateForm] = useState({
    name: '',
    phone: '',
    role: '',
    experience: '',
    notes: '',
  });
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeFileDataUrl, setResumeFileDataUrl] = useState<string | null>(null);
  const [resumeError, setResumeError] = useState<string | null>(null);
  const [candidateSubmitting, setCandidateSubmitting] = useState(false);
  const [candidateSuccess, setCandidateSuccess] = useState(false);

  // Employer Requirement Modal State
  const [employerModalOpen, setEmployerModalOpen] = useState(false);
  const [employerForm, setEmployerForm] = useState({
    name: '',
    phone: '',
    businessName: '',
    role: '',
    location: '',
    notes: '',
  });
  const [employerSubmitting, setEmployerSubmitting] = useState(false);
  const [employerSuccess, setEmployerSuccess] = useState(false);

  // Handle Candidate Inputs
  const handleCandidateChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setCandidateForm((prev) => ({ ...prev, [name]: value }));
  };

  // Handle Resume File Upload
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setResumeError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (10MB)
    if (file.size > 10 * 1024 * 1024) {
      setResumeError('फाईलची साईझ 10MB पेक्षा कमी असावी.');
      return;
    }

    setResumeFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setResumeFileDataUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Submit Candidate Resume Form
  const handleCandidateSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResumeError(null);

    if (!candidateForm.name.trim()) {
      setResumeError('कृपया आपले नाव प्रविष्ट करा.');
      return;
    }

    if (!candidateForm.phone.trim()) {
      setResumeError('कृपया संपर्क फोन नंबर प्रविष्ट करा.');
      return;
    }

    setCandidateSubmitting(true);

    try {
      const res = await fetch('/api/employment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'candidate',
          name: candidateForm.name,
          phone: candidateForm.phone,
          role: candidateForm.role,
          experience: candidateForm.experience,
          notes: candidateForm.notes,
          fileDataUrl: resumeFileDataUrl,
          fileName: resumeFile ? resumeFile.name : null,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setCandidateSuccess(true);
      } else {
        setResumeError(data.error || 'सबमिट करताना त्रुटी आली.');
      }
    } catch (err) {
      console.error(err);
      setResumeError('सर्व्हरशी संपर्क साधता आला नाही.');
    } finally {
      setCandidateSubmitting(false);
    }
  };

  // Handle Employer Inputs
  const handleEmployerChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEmployerForm((prev) => ({ ...prev, [name]: value }));
  };

  // Submit Employer Requirement Form
  const handleEmployerSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setEmployerSubmitting(true);

    try {
      const res = await fetch('/api/employment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'employer',
          name: employerForm.name,
          phone: employerForm.phone,
          businessName: employerForm.businessName,
          role: employerForm.role,
          location: employerForm.location,
          notes: employerForm.notes,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setEmployerSuccess(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEmployerSubmitting(false);
    }
  };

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
                <Briefcase className="w-4 h-4 text-[#C5A059]" />
                <span>विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे • रजिस्टर नं. 42242)</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif text-white">
                रोजगार / नोकरी संधी
              </h1>
              <p className="text-base sm:text-lg text-stone-300">
                समाजातील नोकरी शोधणारे आणि नोकरी देणारे व्यावसायिक / संस्था यांना जोडणारे माध्यम.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="space-y-12">
            
            {/* Section Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#320A12]">
                रोजगार व्यासपीठ
              </h2>
              <p className="text-sm sm:text-base text-stone-600">
                सुवर्ण व्यवसाय, कार्यालयीन नोकऱ्या व इतर तांत्रिक क्षेत्रातील रोजगाराच्या संधींचे आदान-प्रदान करण्यासाठी हे दालन सुरू करण्यात आले आहे.
              </p>
            </div>

            {/* DUAL PATHWAY CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* PATHWAY 1: FOR JOB SEEKERS */}
              <div className="bg-white rounded-2xl border border-[#C5A059]/30 p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] border border-[#C5A059]/40 flex items-center justify-center text-[#320A12]">
                    <UserCheck className="w-6 h-6 text-[#C5A059]" />
                  </div>

                  <span className="text-xs font-bold text-[#C5A059] tracking-wider uppercase block">
                    उमेदवार (Job Seekers)
                  </span>

                  <h3 className="text-2xl font-bold font-serif text-[#320A12]">
                    मला नोकरी हवी आहे
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    आपला Resume किंवा व्यावसायिक अनुभव / Profile सादर करा. सुवर्ण अलंकार निर्माण, डिझायनिंग, सेल्स, किंवा इतर क्षेत्रातील योग्य नोकरीची संधी उपलब्ध झाल्यावर आपल्याशी संपर्क साधला जाईल.
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-stone-700 pt-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                      <span>आपली कौशल्ये व अनुभव नोंदवा</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                      <span>Resume (PDF, Word, Image) अपलोड करा</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      setCandidateModalOpen(true);
                      setCandidateSuccess(false);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#320A12] hover:bg-[#480F1B] text-[#FAF7F2] font-bold text-sm transition-all shadow-md cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>Resume / Profile सादर करा</span>
                  </button>
                </div>
              </div>


              {/* PATHWAY 2: FOR EMPLOYERS */}
              <div className="bg-white rounded-2xl border border-[#C5A059]/30 p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F4EFE6] border border-[#C5A059]/40 flex items-center justify-center text-[#320A12]">
                    <Building className="w-6 h-6 text-[#C5A059]" />
                  </div>

                  <span className="text-xs font-bold text-[#C5A059] tracking-wider uppercase block">
                    नियोक्ता (Employers / Shop Owners)
                  </span>

                  <h3 className="text-2xl font-bold font-serif text-[#320A12]">
                    मला कर्मचारी हवा आहे
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    आपल्या सुवर्ण पेढी, कारखाना, ऑफिस किंवा व्यवसायासाठी आवश्यक असलेल्या कुशल / अकुशल मनुष्यबळाची माहिती प्रकाशित करा.
                  </p>

                  <ul className="space-y-2 text-xs sm:text-sm text-stone-700 pt-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                      <span>आवश्यक पद व कामाचे स्वरूप सांगा</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#C5A059]" />
                      <span>समाजातील योग्य उमेदवारांशी थेट संपर्क</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEmployerModalOpen(true);
                      setEmployerSuccess(false);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-[#320A12] text-[#320A12] font-bold text-sm hover:bg-[#320A12] hover:text-[#FAF7F2] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>नोकरीची आवश्यकता नोंदवा</span>
                  </button>
                </div>
              </div>

            </div>

            {/* Support Notice */}
            <div className="p-6 rounded-2xl bg-[#F4EFE6] border border-[#C5A059]/40 text-center space-y-3">
              <h3 className="font-serif font-bold text-lg text-[#320A12]">
                सुवर्ण व्यवसाय व कौशल्य विकास
              </h3>
              <p className="text-sm text-stone-600 max-w-2xl mx-auto">
                रोजगार विषयी अधिक माहितीसाठी किंवा नवीन नोकरी जाहीर करण्यासाठी समाज पदाधिकाऱ्यांशी संपर्क साधावा.
              </p>
              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#320A12] hover:text-[#C5A059] transition-colors"
                >
                  <span>मुख्यपृष्ठावर परत जा</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* =========================================================================
          MODAL 1: CANDIDATE RESUME / PROFILE UPLOAD FORM
      ========================================================================= */}
      {candidateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border-2 border-[#C5A059] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in fade-in duration-200">
            
            <button
              type="button"
              onClick={() => setCandidateModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-stone-500 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {candidateSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-serif text-[#320A12]">
                  Resume / Profile सादर झाला!
                </h3>
                <p className="text-sm text-stone-600">
                  धन्यवाद {candidateForm.name}! तुमची माहिती बॅकएंड सर्व्हरवर यशस्वीरीत्या जतन झाली आहे.
                </p>
                <button
                  type="button"
                  onClick={() => setCandidateModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#320A12] text-[#FAF7F2] font-semibold text-sm hover:bg-[#480F1B] transition-colors"
                >
                  बंद करा
                </button>
              </div>
            ) : (
              <form onSubmit={handleCandidateSubmit} className="space-y-5">
                <div className="border-b border-stone-200 pb-3">
                  <h3 className="text-xl font-bold font-serif text-[#320A12] flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#C5A059]" />
                    <span>Resume / Profile सादर करा</span>
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    आपली माहिती व Resume सबमिट करा (बॅकएंड सर्व्हरवर सेव्ह होईल).
                  </p>
                </div>

                {resumeError && (
                  <div className="p-3 rounded-lg bg-rose-50 text-rose-700 text-xs flex items-center gap-2 border border-rose-200">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{resumeError}</span>
                  </div>
                )}

                <div className="space-y-4 text-left">
                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      पूर्ण नाव (Full Name) *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={candidateForm.name}
                      onChange={handleCandidateChange}
                      placeholder="उदा. राहुल सुरेश सोनार"
                      required
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      संपर्क फोन नंबर (Mobile No.) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={candidateForm.phone}
                      onChange={handleCandidateChange}
                      placeholder="उदा. 9822000000"
                      required
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      क्षेत्र / पद (Preferred Field / Role)
                    </label>
                    <input
                      type="text"
                      name="role"
                      value={candidateForm.role}
                      onChange={handleCandidateChange}
                      placeholder="उदा. सुवर्ण व्यवसाय / Sales / CAD / Accounts"
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      अनुभव (Experience)
                    </label>
                    <input
                      type="text"
                      name="experience"
                      value={candidateForm.experience}
                      onChange={handleCandidateChange}
                      placeholder="उदा. 3 वर्षे सुवर्ण पेढीत काम"
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  {/* RESUME FILE UPLOAD BOX */}
                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      Resume फाईल अपलोड (PDF, Word, Image • max 10MB)
                    </label>

                    {resumeFile ? (
                      <div className="flex items-center justify-between p-3 rounded-lg bg-[#FAF7F2] border border-[#C5A059]/40 text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <FileText className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                          <span className="font-semibold text-stone-800 truncate">{resumeFile.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeFile(null);
                            setResumeFileDataUrl(null);
                          }}
                          className="text-rose-600 hover:text-rose-800 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center p-5 border-2 border-dashed border-stone-300 hover:border-[#C5A059] rounded-xl cursor-pointer bg-[#FAF7F2] hover:bg-[#F4EFE6] transition-colors group">
                        <Upload className="w-7 h-7 text-[#C5A059] mb-1 group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-semibold text-stone-700">
                          Resume / फाईल निवडण्यासाठी येथे क्लिक करा
                        </span>
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setCandidateModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-stone-300 text-stone-700 text-xs font-semibold hover:bg-stone-100"
                  >
                    रद्द करा
                  </button>
                  <button
                    type="submit"
                    disabled={candidateSubmitting}
                    className="px-6 py-2 rounded-lg bg-[#320A12] text-[#FAF7F2] text-xs font-bold hover:bg-[#480F1B] transition-colors cursor-pointer"
                  >
                    {candidateSubmitting ? 'सादर होत आहे...' : 'सबमिट करा (Submit)'}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: EMPLOYER REQUIREMENT FORM
      ========================================================================= */}
      {employerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border-2 border-[#C5A059] max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8 animate-in fade-in duration-200">
            
            <button
              type="button"
              onClick={() => setEmployerModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-stone-500 hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {employerSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-serif text-[#320A12]">
                  माहिती नोंदवली गेली!
                </h3>
                <p className="text-sm text-stone-600">
                  धन्यवाद {employerForm.name}! नोकरीची आवश्यकता बॅकएंड सर्व्हरवर सेव्ह झाली आहे.
                </p>
                <button
                  type="button"
                  onClick={() => setEmployerModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#320A12] text-[#FAF7F2] font-semibold text-sm hover:bg-[#480F1B] transition-colors"
                >
                  बंद करा
                </button>
              </div>
            ) : (
              <form onSubmit={handleEmployerSubmit} className="space-y-4">
                <div className="border-b border-stone-200 pb-3">
                  <h3 className="text-xl font-bold font-serif text-[#320A12] flex items-center gap-2">
                    <Building className="w-5 h-5 text-[#C5A059]" />
                    <span>नोकरीची आवश्यकता नोंदवा</span>
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    आपल्या दुकानातील किंवा कंपनीतील कर्मचारी आवश्यकतेचे तपशील भरा.
                  </p>
                </div>

                <div className="space-y-3.5 text-left">
                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      दुकान / पेढी / कंपनी नाव (Business Name)
                    </label>
                    <input
                      type="text"
                      name="businessName"
                      value={employerForm.businessName}
                      onChange={handleEmployerChange}
                      placeholder="उदा. पी. एन. सोनार ज्वेलर्स"
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      संपर्क व्यक्ती नाव (Contact Person Name) *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={employerForm.name}
                      onChange={handleEmployerChange}
                      placeholder="उदा. श्री सुरेश पाटणकर"
                      required
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      संपर्क फोन नंबर (Mobile No.) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={employerForm.phone}
                      onChange={handleEmployerChange}
                      placeholder="उदा. 9822000000"
                      required
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      आवश्यक पद (Required Role)
                    </label>
                    <input
                      type="text"
                      name="role"
                      value={employerForm.role}
                      onChange={handleEmployerChange}
                      placeholder="उदा. सेल्समन / कारीगर / अकाउंटंट"
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-800 mb-1">
                      ठिकाण / पत्ता (Location)
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={employerForm.location}
                      onChange={handleEmployerChange}
                      placeholder="उदा. लक्ष्मी रोड, पुणे"
                      className="w-full px-3.5 py-2 rounded-lg border border-stone-300 focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-stone-200 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setEmployerModalOpen(false)}
                    className="px-4 py-2 rounded-lg border border-stone-300 text-stone-700 text-xs font-semibold hover:bg-stone-100"
                  >
                    रद्द करा
                  </button>
                  <button
                    type="submit"
                    disabled={employerSubmitting}
                    className="px-6 py-2 rounded-lg bg-[#320A12] text-[#FAF7F2] text-xs font-bold hover:bg-[#480F1B] transition-colors cursor-pointer"
                  >
                    {employerSubmitting ? 'नोंद होत आहे...' : 'सबमिट करा (Submit)'}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
