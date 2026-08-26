import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const RESUME_DIR = path.join(process.cwd(), 'public', 'uploads', 'resumes');
const EMPLOYMENT_FILE = path.join(DATA_DIR, 'employment.json');

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(RESUME_DIR)) {
    fs.mkdirSync(RESUME_DIR, { recursive: true });
  }
  if (!fs.existsSync(EMPLOYMENT_FILE)) {
    fs.writeFileSync(EMPLOYMENT_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

// GET: Retrieve all employment submissions
export async function GET() {
  try {
    ensureDirectories();
    const fileData = fs.readFileSync(EMPLOYMENT_FILE, 'utf-8');
    const records = JSON.parse(fileData || '[]');
    return NextResponse.json({ success: true, count: records.length, data: records });
  } catch (error) {
    console.error('Error fetching employment data:', error);
    return NextResponse.json({ success: false, error: 'डेटा लोड करताना त्रुटी आली.' }, { status: 500 });
  }
}

// POST: Save Candidate Resume or Employer Requirement to backend
export async function POST(req: NextRequest) {
  try {
    ensureDirectories();
    const body = await req.json();

    const {
      type, // 'candidate' (Job Seeker) or 'employer' (Employer Requirement)
      name,
      phone,
      role,
      experience,
      businessName,
      location,
      notes,
      fileDataUrl,
      fileName,
    } = body;

    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'कृपया नाव प्रविष्ट करा.' },
        { status: 400 }
      );
    }

    if (!phone || !phone.trim()) {
      return NextResponse.json(
        { success: false, error: 'कृपया संपर्क फोन नंबर प्रविष्ट करा.' },
        { status: 400 }
      );
    }

    let savedFilePath = null;
    if (fileDataUrl && fileDataUrl.startsWith('data:')) {
      try {
        const matches = fileDataUrl.match(/^data:(.+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          const mime = matches[1];
          const base64Data = matches[2];
          let ext = 'pdf';
          if (mime.includes('word') || mime.includes('docx')) ext = 'docx';
          else if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
          else if (mime.includes('png')) ext = 'png';
          else if (mime.includes('pdf')) ext = 'pdf';

          const safeFileName = `resume_${Date.now()}_${Math.floor(Math.random() * 10000)}.${ext}`;
          const fullPath = path.join(RESUME_DIR, safeFileName);
          fs.writeFileSync(fullPath, Buffer.from(base64Data, 'base64'));
          savedFilePath = `/uploads/resumes/${safeFileName}`;
        }
      } catch (fErr) {
        console.error('Error saving uploaded resume file:', fErr);
      }
    }

    const newRecord = {
      id: `EMP_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      submittedAt: new Date().toISOString(),
      submittedAtFormatted: new Date().toLocaleString('mr-IN', { timeZone: 'Asia/Kolkata' }),
      type: type || 'candidate',
      name: name.trim(),
      phone: phone.trim(),
      role: role ? role.trim() : '',
      experience: experience ? experience.trim() : '',
      businessName: businessName ? businessName.trim() : '',
      location: location ? location.trim() : '',
      notes: notes ? notes.trim() : '',
      savedFilePath: savedFilePath || null,
      originalFileName: fileName || null,
    };

    const fileData = fs.readFileSync(EMPLOYMENT_FILE, 'utf-8');
    const records = JSON.parse(fileData || '[]');
    records.unshift(newRecord);

    fs.writeFileSync(EMPLOYMENT_FILE, JSON.stringify(records, null, 2), 'utf-8');

    return NextResponse.json({
      success: true,
      message: type === 'candidate'
        ? 'तुमचा Resume / Profile बॅकएंड सर्व्हरवर यशस्वीरीत्या सबमिट झाला आहे!'
        : 'आपली नोकरीची आवश्यकता यशस्वीरीत्या नोंदवली गेली आहे!',
      record: newRecord,
    });
  } catch (error) {
    console.error('Error saving employment record:', error);
    return NextResponse.json(
      { success: false, error: 'सर्व्हरमध्ये डेटा सेव्ह करताना त्रुटी आली.' },
      { status: 500 }
    );
  }
}

// DELETE: Delete an employment record by ID or clear all
export async function DELETE(req: NextRequest) {
  try {
    ensureDirectories();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const clearAll = searchParams.get('clearAll');

    const fileData = fs.readFileSync(EMPLOYMENT_FILE, 'utf-8');
    let records = JSON.parse(fileData || '[]');

    if (clearAll === 'true') {
      records = [];
      fs.writeFileSync(EMPLOYMENT_FILE, JSON.stringify([], null, 2), 'utf-8');
      return NextResponse.json({ success: true, message: 'सर्व रोजगार नोंदणी डिलीट करण्यात आल्या.' });
    }

    if (!id) {
      return NextResponse.json({ success: false, error: 'डिलीट करण्यासाठी ID निवडा.' }, { status: 400 });
    }

    const filtered = records.filter((r: { id: string }) => r.id !== id);
    fs.writeFileSync(EMPLOYMENT_FILE, JSON.stringify(filtered, null, 2), 'utf-8');

    return NextResponse.json({ success: true, message: `रोजगार नोंदणी (${id}) डिलीट झाली.` });
  } catch (error) {
    console.error('Error deleting employment record:', error);
    return NextResponse.json({ success: false, error: 'डेटा डिलीट करताना त्रुटी आली.' }, { status: 500 });
  }
}
