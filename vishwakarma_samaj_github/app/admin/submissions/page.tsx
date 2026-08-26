'use client';

import React, { useState, useEffect, FormEvent } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Database,
  FileSpreadsheet,
  RefreshCw,
  Phone,
  Calendar,
  Eye,
  Trash2,
  Heart,
  Briefcase,
  Download,
  FileText,
  Lock,
  ShieldAlert,
  KeyRound,
  LogOut
} from 'lucide-react';

const ADMIN_PASSWORD = '42242'; // Secret Admin Password

interface SubmissionRecord {
  id: string;
  submittedAtFormatted: string;
  candidateType: string;
  name: string;
  dob: string;
  tob: string;
  pob: string;
  height: string;
  gotra: string;
  rashi: string;
  education: string;
  profession: string;
  income: string;
  parentsName: string;
  address: string;
  maternalUncleName: string;
  maternalUncleAddress: string;
  expectations: string;
  contactPhone: string;
  informantName: string;
  informantRelation: string;
  informantPhone: string;
  photoPath: string | null;
}

interface EmploymentRecord {
  id: string;
  submittedAtFormatted: string;
  type: 'candidate' | 'employer';
  name: string;
  phone: string;
  role: string;
  experience: string;
  businessName: string;
  location: string;
  notes: string;
  savedFilePath: string | null;
  originalFileName: string | null;
}

export default function AdminSubmissionsPage() {
  // Password Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [inputPassword, setInputPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Tab & Data State
  const [activeTab, setActiveTab] = useState<'matrimonial' | 'employment'>('matrimonial');

  // Matrimonial State
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<SubmissionRecord | null>(null);

  // Employment State
  const [employmentRecords, setEmploymentRecords] = useState<EmploymentRecord[]>([]);
  const [empLoading, setEmpLoading] = useState(false);
  const [selectedEmpRecord, setSelectedEmpRecord] = useState<EmploymentRecord | null>(null);

  // Handle Login Form Submit
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (inputPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('samaj_admin_authenticated', 'true');
      }
    } else {
      setAuthError('पासवर्ड चुकीचा आहे! कृपया अधिकृत पिन/पासवर्ड टाका.');
    }
  };

  // Auto restore session if logged in in current tab
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedAuth = sessionStorage.getItem('samaj_admin_authenticated');
      if (savedAuth === 'true') {
        setIsAuthenticated(true);
      }
    }
  }, []);

  // Fetch Matrimonial Submissions
  const fetchSubmissions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/submit');
      const data = await res.json();
      if (data.success) {
        setSubmissions(data.data || []);
      } else {
        setError(data.error || 'डेटा लोड करताना त्रुटी आली.');
      }
    } catch (err) {
      console.error(err);
      setError('सर्व्हरशी संपर्क साधता आला नाही.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch Employment Submissions
  const fetchEmploymentSubmissions = async () => {
    setEmpLoading(true);
    try {
      const res = await fetch('/api/employment');
      const data = await res.json();
      if (data.success) {
        setEmploymentRecords(data.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEmpLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchSubmissions();
      fetchEmploymentSubmissions();
    }
  }, [isAuthenticated]);

  // Matrimonial Excel CSV Download
  const downloadMatrimonialExcel = () => {
    if (submissions.length === 0) return;

    const headers = [
      'ID',
      'नोंदणी वेळ',
      'प्रकार (वधू/वर)',
      'नाव',
      'संपर्क फोन',
      'जन्म तारीख',
      'जन्म वेळ',
      'जन्म ठिकाण',
      'उंची',
      'गोत्र',
      'रास',
      'शिक्षण',
      'व्यवसाय',
      'उत्पन्न',
      'पालकांचे नाव',
      'पत्ता',
      'मामाचे नाव',
      'मामाचा पत्ता',
      'अपेक्षा',
      'माहिती देणारा',
    ];

    const escapeCsv = (val: string | null | undefined) => {
      if (!val) return '""';
      const cleanVal = String(val).replace(/"/g, '""');
      return `"${cleanVal}"`;
    };

    const rows = submissions.map((rec) => [
      escapeCsv(rec.id),
      escapeCsv(rec.submittedAtFormatted),
      escapeCsv(rec.candidateType),
      escapeCsv(rec.name),
      escapeCsv(rec.contactPhone),
      escapeCsv(rec.dob),
      escapeCsv(rec.tob),
      escapeCsv(rec.pob),
      escapeCsv(rec.height),
      escapeCsv(rec.gotra),
      escapeCsv(rec.rashi),
      escapeCsv(rec.education),
      escapeCsv(rec.profession),
      escapeCsv(rec.income),
      escapeCsv(rec.parentsName),
      escapeCsv(rec.address),
      escapeCsv(rec.maternalUncleName),
      escapeCsv(rec.maternalUncleAddress),
      escapeCsv(rec.expectations),
      escapeCsv(`${rec.informantName || ''} (${rec.informantRelation || ''}) - ${rec.informantPhone || ''}`),
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `matrimonial_submissions_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Employment Excel CSV Download
  const downloadEmploymentExcel = () => {
    if (employmentRecords.length === 0) return;

    const headers = [
      'ID',
      'नोंदणी वेळ',
      'प्रकार (उमेदवार / नियोक्ता)',
      'नाव / संपर्क व्यक्ती',
      'संपर्क फोन',
      'पद / Role',
      'अनुभव / अनुभव तपशील',
      'दुकान / पेढी नाव',
      'ठिकाण / पत्ता',
      'Resume फाईल पथ',
    ];

    const escapeCsv = (val: string | null | undefined) => {
      if (!val) return '""';
      const cleanVal = String(val).replace(/"/g, '""');
      return `"${cleanVal}"`;
    };

    const rows = employmentRecords.map((rec) => [
      escapeCsv(rec.id),
      escapeCsv(rec.submittedAtFormatted),
      escapeCsv(rec.type === 'candidate' ? 'उमेदवार (Job Seeker)' : 'नियोक्ता (Employer)'),
      escapeCsv(rec.name),
      escapeCsv(rec.phone),
      escapeCsv(rec.role),
      escapeCsv(rec.experience),
      escapeCsv(rec.businessName),
      escapeCsv(rec.location),
      escapeCsv(rec.savedFilePath),
    ]);

    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `employment_records_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Delete Matrimonial Submission
  const deleteSubmission = async (id: string) => {
    if (!window.confirm(`तुम्हाला हा वधू-वर अर्ज (${id}) डिलीट करायचा आहे का?`)) return;

    try {
      const res = await fetch(`/api/submit?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSubmissions((prev) => prev.filter((item) => item.id !== id));
        if (selectedRecord?.id === id) setSelectedRecord(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Employment Record
  const deleteEmploymentRecord = async (id: string) => {
    if (!window.confirm(`तुम्हाला ही नोंदणी (${id}) डिलीट करायची आहे का?`)) return;

    try {
      const res = await fetch(`/api/employment?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setEmploymentRecords((prev) => prev.filter((item) => item.id !== id));
        if (selectedEmpRecord?.id === id) setSelectedEmpRecord(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Logout Handler
  const handleLogout = () => {
    setIsAuthenticated(false);
    setInputPassword('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('samaj_admin_authenticated');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1B18] font-sans">
      <Header />

      <main className="flex-grow pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* =========================================================================
            PASSWORD LOCK SCREEN (WHEN NOT AUTHENTICATED)
        ========================================================================= */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto my-12 bg-white rounded-2xl border-2 border-[#C5A059] p-8 shadow-2xl space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#320A12] text-[#C5A059] flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h1 className="text-2xl font-bold font-serif text-[#320A12]">
                सुरक्षित ॲडमिन पॅनेल
              </h1>
              <p className="text-xs text-stone-500">
                विश्वकर्मा पांचाळ सुवर्णकार समाज (पुणे • रजिस्टर नं. 42242)
              </p>
            </div>

            {authError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center justify-center gap-2">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-stone-800 mb-1 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>ॲडमिन पासवर्ड / PIN टाका</span>
                </label>
                <input
                  type="password"
                  value={inputPassword}
                  onChange={(e) => setInputPassword(e.target.value)}
                  placeholder="पासवर्ड प्रविष्ट करा..."
                  required
                  className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:border-[#C5A059] focus:ring-2 focus:ring-[#C5A059]/20 outline-none text-base font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#320A12] hover:bg-[#480F1B] text-[#FAF7F2] font-bold text-sm shadow-md transition-all cursor-pointer"
              >
                लॉगिन करा (Login)
              </button>
            </form>

            <p className="text-[11px] text-stone-400 border-t border-stone-100 pt-4">
              टीप: सर्व प्राप्त अर्ज बॅकएंड सर्व्हरवर (data/submissions.json) सुरक्षित सेव्ह आहेत.
            </p>
          </div>
        ) : (
          /* =========================================================================
              AUTHENTICATED ADMIN DASHBOARD
          ========================================================================= */
          <>
            {/* Page Header */}
            <div className="bg-[#24060C] text-white p-8 rounded-2xl shadow-lg mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#C5A059]/20 text-[#DFCA95] text-xs font-semibold uppercase tracking-wider mb-2">
                  <Database className="w-4 h-4 text-[#C5A059]" />
                  <span>बॅकएंड डेटाबेस प्रशासन</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold font-serif text-white">
                  समाजाचे सर्व प्राप्त अर्ज व डेटाबेस
                </h1>
                <p className="text-xs sm:text-sm text-stone-300 mt-1">
                  वधू-वर सूचक अर्ज आणि रोजगार/नोकरी नोंदणींची सर्व माहिती येथे सुरक्षित जतन आहे.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    fetchSubmissions();
                    fetchEmploymentSubmissions();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer border border-white/20"
                >
                  <RefreshCw className={`w-4 h-4 ${loading || empLoading ? 'animate-spin' : ''}`} />
                  <span>रिफ्रेश</span>
                </button>

                {activeTab === 'matrimonial' ? (
                  <button
                    type="button"
                    onClick={downloadMatrimonialExcel}
                    disabled={submissions.length === 0}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer shadow-md disabled:opacity-50"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>वधू-वर Excel डाऊनलोड</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={downloadEmploymentExcel}
                    disabled={employmentRecords.length === 0}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all cursor-pointer shadow-md disabled:opacity-50"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>रोजगार Excel डाऊनलोड</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-200 hover:text-white text-xs font-semibold border border-rose-500/40 transition-colors cursor-pointer"
                  title="लॉगआउट करा"
                >
                  <LogOut className="w-4 h-4" />
                  <span>लॉगआउट</span>
                </button>
              </div>
            </div>

            {/* TAB SWITCHER */}
            <div className="flex items-center gap-4 border-b border-stone-300 mb-8 pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('matrimonial')}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer ${
                  activeTab === 'matrimonial'
                    ? 'bg-[#320A12] text-white shadow-md'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Heart className={`w-4 h-4 ${activeTab === 'matrimonial' ? 'text-[#C5A059]' : 'text-stone-500'}`} />
                <span>01. वधू-वर सूचक अर्ज ({submissions.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('employment')}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer ${
                  activeTab === 'employment'
                    ? 'bg-[#320A12] text-white shadow-md'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                <Briefcase className={`w-4 h-4 ${activeTab === 'employment' ? 'text-[#C5A059]' : 'text-stone-500'}`} />
                <span>02. रोजगार व नोकरी नोंदणी ({employmentRecords.length})</span>
              </button>
            </div>

            {/* TAB 1: MATRIMONIAL */}
            {activeTab === 'matrimonial' && (
              loading ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 shadow-sm">
                  <RefreshCw className="w-8 h-8 text-[#C5A059] animate-spin mx-auto mb-3" />
                  <p className="text-sm font-semibold text-stone-700">वधू-वर अर्ज लोड होत आहेत...</p>
                </div>
              ) : submissions.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 shadow-sm space-y-3">
                  <Database className="w-12 h-12 text-stone-300 mx-auto" />
                  <h3 className="text-lg font-bold text-[#320A12]">अजून एकही वधू-वर अर्ज प्राप्त झालेला नाही</h3>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider block">
                      प्राप्त झालेले वधू-वर अर्ज ({submissions.length})
                    </span>

                    <div className="space-y-3">
                      {submissions.map((rec) => (
                        <div
                          key={rec.id}
                          className={`p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                            selectedRecord?.id === rec.id
                              ? 'bg-[#320A12] text-white border-[#C5A059] shadow-md ring-2 ring-[#C5A059]/40'
                              : 'bg-white text-stone-800 border-stone-200 hover:border-[#C5A059]'
                          }`}
                        >
                          <div
                            onClick={() => setSelectedRecord(rec)}
                            className="space-y-1 flex-grow cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                                rec.candidateType === 'वधू'
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {rec.candidateType}
                              </span>
                              <h3 className={`font-bold text-base font-serif ${selectedRecord?.id === rec.id ? 'text-white' : 'text-[#320A12]'}`}>
                                {rec.name}
                              </h3>
                            </div>

                            <div className={`flex flex-wrap gap-x-4 gap-y-1 text-xs ${selectedRecord?.id === rec.id ? 'text-stone-300' : 'text-stone-500'}`}>
                              <span className="flex items-center gap-1">
                                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                                {rec.contactPhone}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                                {rec.submittedAtFormatted}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedRecord(rec)}
                              className={`p-2 rounded-lg transition-colors ${
                                selectedRecord?.id === rec.id
                                  ? 'bg-[#C5A059] text-[#24060C]'
                                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                              }`}
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteSubmission(rec.id);
                              }}
                              className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                              title="अर्ज डिलीट करा"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inspection Card */}
                  <div className="lg:col-span-5">
                    {selectedRecord ? (
                      <div className="bg-white rounded-2xl border-2 border-[#C5A059]/50 p-6 shadow-lg space-y-6 sticky top-28">
                        <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
                          <div>
                            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                              अर्ज तपशील (ID: {selectedRecord.id})
                            </span>
                            <h2 className="text-xl font-bold font-serif text-[#320A12] mt-0.5">
                              {selectedRecord.name} ({selectedRecord.candidateType})
                            </h2>
                          </div>

                          <button
                            type="button"
                            onClick={() => deleteSubmission(selectedRecord.id)}
                            className="p-2 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors flex items-center gap-1 text-xs font-semibold"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>डिलीट</span>
                          </button>
                        </div>

                        {selectedRecord.photoPath && (
                          <div className="w-36 h-44 rounded-xl border-2 border-[#C5A059] overflow-hidden mx-auto shadow-md">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={selectedRecord.photoPath}
                              alt="उमेदवार फोटो"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}

                        <div className="space-y-2 text-xs sm:text-sm text-stone-800 divide-y divide-stone-100 max-h-[420px] overflow-y-auto pr-1">
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">जन्म दिनांक:</span> <span className="font-semibold">{selectedRecord.dob || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">जन्मवेळ:</span> <span className="font-semibold">{selectedRecord.tob || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">जन्म ठिकाण:</span> <span className="font-semibold">{selectedRecord.pob || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">उंची:</span> <span className="font-semibold">{selectedRecord.height || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">गोत्र:</span> <span className="font-semibold">{selectedRecord.gotra || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">रास:</span> <span className="font-semibold">{selectedRecord.rashi || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">शिक्षण:</span> <span className="font-semibold">{selectedRecord.education || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">व्यवसाय / नोकरी:</span> <span className="font-semibold">{selectedRecord.profession || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">मासिक प्राप्ती:</span> <span className="font-semibold">{selectedRecord.income || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">पालकांचे नाव:</span> <span className="font-semibold">{selectedRecord.parentsName || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">पत्ता:</span> <span className="font-semibold">{selectedRecord.address || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">मामाचे नाव:</span> <span className="font-semibold">{selectedRecord.maternalUncleName || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">मामाचा पत्ता:</span> <span className="font-semibold">{selectedRecord.maternalUncleAddress || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">अपेक्षा:</span> <span className="font-semibold">{selectedRecord.expectations || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">संपर्क फोन नंबर:</span> <span className="font-bold text-[#320A12]">{selectedRecord.contactPhone || '---'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">माहिती देणारा:</span> <span className="font-semibold">{selectedRecord.informantName || '---'} ({selectedRecord.informantRelation || 'नाते'}) - {selectedRecord.informantPhone || ''}</span></div>
                        </div>

                      </div>
                    ) : (
                      <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center text-stone-500 space-y-2">
                        <Eye className="w-8 h-8 text-stone-300 mx-auto" />
                        <p className="text-sm font-semibold">तपशील पाहण्यासाठी डावीकडील अर्जावर क्लिक करा</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            )}

            {/* TAB 2: EMPLOYMENT */}
            {activeTab === 'employment' && (
              empLoading ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 shadow-sm">
                  <RefreshCw className="w-8 h-8 text-[#C5A059] animate-spin mx-auto mb-3" />
                  <p className="text-sm font-semibold text-stone-700">रोजगार नोंदणी डेटा लोड होत आहे...</p>
                </div>
              ) : employmentRecords.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-stone-200 shadow-sm space-y-3">
                  <Briefcase className="w-12 h-12 text-stone-300 mx-auto" />
                  <h3 className="text-lg font-bold text-[#320A12]">अजून एकही रोजगार नोंदणी प्राप्त झालेली नाही</h3>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider block">
                      प्राप्त रोजगार व नोकरी नोंदणी ({employmentRecords.length})
                    </span>

                    <div className="space-y-3">
                      {employmentRecords.map((emp) => (
                        <div
                          key={emp.id}
                          className={`p-5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                            selectedEmpRecord?.id === emp.id
                              ? 'bg-[#320A12] text-white border-[#C5A059] shadow-md ring-2 ring-[#C5A059]/40'
                              : 'bg-white text-stone-800 border-stone-200 hover:border-[#C5A059]'
                          }`}
                        >
                          <div
                            onClick={() => setSelectedEmpRecord(emp)}
                            className="space-y-1 flex-grow cursor-pointer"
                          >
                            <div className="flex items-center gap-2">
                              <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                                emp.type === 'candidate'
                                  ? 'bg-amber-100 text-amber-900'
                                  : 'bg-indigo-100 text-indigo-900'
                              }`}>
                                {emp.type === 'candidate' ? 'उमेदवार (Job Seeker)' : 'नियोक्ता (Employer)'}
                              </span>
                              <h3 className={`font-bold text-base font-serif ${selectedEmpRecord?.id === emp.id ? 'text-white' : 'text-[#320A12]'}`}>
                                {emp.name} {emp.businessName ? `(${emp.businessName})` : ''}
                              </h3>
                            </div>

                            <div className={`flex flex-wrap gap-x-4 gap-y-1 text-xs ${selectedEmpRecord?.id === emp.id ? 'text-stone-300' : 'text-stone-500'}`}>
                              <span className="flex items-center gap-1">
                                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                                {emp.phone}
                              </span>
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                                {emp.submittedAtFormatted}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedEmpRecord(emp)}
                              className={`p-2 rounded-lg transition-colors ${
                                selectedEmpRecord?.id === emp.id
                                  ? 'bg-[#C5A059] text-[#24060C]'
                                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                              }`}
                            >
                              <Eye className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteEmploymentRecord(emp.id);
                              }}
                              className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                              title="नोंद डिलीट करा"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Inspection Card */}
                  <div className="lg:col-span-5">
                    {selectedEmpRecord ? (
                      <div className="bg-white rounded-2xl border-2 border-[#C5A059]/50 p-6 shadow-lg space-y-6 sticky top-28">
                        <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
                          <div>
                            <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">
                              रोजगार नोंदणी तपशील ({selectedEmpRecord.id})
                            </span>
                            <h2 className="text-xl font-bold font-serif text-[#320A12] mt-0.5">
                              {selectedEmpRecord.name}
                            </h2>
                          </div>

                          <button
                            type="button"
                            onClick={() => deleteEmploymentRecord(selectedEmpRecord.id)}
                            className="p-2 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors flex items-center gap-1 text-xs font-semibold"
                          >
                            <Trash2 className="w-4 h-4" />
                            <span>डिलीट</span>
                          </button>
                        </div>

                        {selectedEmpRecord.savedFilePath && (
                          <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#C5A059]/40 space-y-2">
                            <div className="flex items-center gap-2 text-xs font-bold text-[#320A12]">
                              <FileText className="w-4 h-4 text-[#C5A059]" />
                              <span>अपलोड केलेला Resume / फाईल</span>
                            </div>
                            <a
                              href={selectedEmpRecord.savedFilePath}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#320A12] text-[#FAF7F2] text-xs font-semibold hover:bg-[#480F1B] transition-colors"
                            >
                              <Download className="w-3.5 h-3.5 text-[#C5A059]" />
                              <span>Resume फाईल उघडा / डाऊनलोड करा</span>
                            </a>
                          </div>
                        )}

                        <div className="space-y-2 text-xs sm:text-sm text-stone-800 divide-y divide-stone-100">
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">प्रकार:</span> <span className="font-semibold">{selectedEmpRecord.type === 'candidate' ? 'उमेदवार (Job Seeker)' : 'नियोक्ता (Employer)'}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">नाव:</span> <span className="font-semibold">{selectedEmpRecord.name}</span></div>
                          <div className="py-1.5 flex justify-between"><span className="text-stone-500">संपर्क फोन:</span> <span className="font-bold text-[#320A12]">{selectedEmpRecord.phone}</span></div>
                          {selectedEmpRecord.businessName && (
                            <div className="py-1.5 flex justify-between"><span className="text-stone-500">दुकान / पेढी नाव:</span> <span className="font-semibold">{selectedEmpRecord.businessName}</span></div>
                          )}
                          {selectedEmpRecord.role && (
                            <div className="py-1.5 flex justify-between"><span className="text-stone-500">क्षेत्र / पद:</span> <span className="font-semibold">{selectedEmpRecord.role}</span></div>
                          )}
                          {selectedEmpRecord.experience && (
                            <div className="py-1.5 flex justify-between"><span className="text-stone-500">अनुभव:</span> <span className="font-semibold">{selectedEmpRecord.experience}</span></div>
                          )}
                          {selectedEmpRecord.location && (
                            <div className="py-1.5 flex justify-between"><span className="text-stone-500">ठिकाण / पत्ता:</span> <span className="font-semibold">{selectedEmpRecord.location}</span></div>
                          )}
                        </div>

                      </div>
                    ) : (
                      <div className="bg-white rounded-2xl border border-stone-200 p-8 text-center text-stone-500 space-y-2">
                        <Eye className="w-8 h-8 text-stone-300 mx-auto" />
                        <p className="text-sm font-semibold">तपशील पाहण्यासाठी डावीकडील नोंदणीवर क्लिक करा</p>
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </>
        )}

      </main>

      <Footer />
    </div>
  );
}
