import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Ensure data directory exists
const DATA_DIR = path.join(process.cwd(), 'data');
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
  if (!fs.existsSync(SUBMISSIONS_FILE)) {
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

// GET: Fetch all saved submissions from backend
export async function GET() {
  try {
    ensureDirectories();
    const fileData = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
    const submissions = JSON.parse(fileData || '[]');
    return NextResponse.json({ success: true, count: submissions.length, data: submissions });
  } catch (error) {
    console.error('Error reading backend submissions:', error);
    return NextResponse.json({ success: false, error: 'माहिती मिळवताना त्रुटी आली.' }, { status: 500 });
  }
}

// POST: Save new form submission to backend file storage
export async function POST(req: NextRequest) {
  try {
    ensureDirectories();
    const body = await req.json();

    const {
      candidateType,
      name,
      dob,
      tob,
      pob,
      height,
      gotra,
      rashi,
      education,
      profession,
      income,
      parentsName,
      address,
      maternalUncleName,
      maternalUncleAddress,
      expectations,
      contactPhone,
      informantName,
      informantRelation,
      informantPhone,
      photoDataUrl,
    } = body;

    // Validate required fields
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'कृपया वधू / वरांचे नाव प्रविष्ट करा.' },
        { status: 400 }
      );
    }

    if (!contactPhone || !contactPhone.trim()) {
      return NextResponse.json(
        { success: false, error: 'कृपया संपर्क फोन नंबर प्रविष्ट करा.' },
        { status: 400 }
      );
    }

    // Save photo to server disk if provided
    let photoPath = null;
    if (photoDataUrl && photoDataUrl.startsWith('data:image')) {
      try {
        const matches = photoDataUrl.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
        if (matches && matches.length === 3) {
          const ext = matches[1];
          const base64Data = matches[2];
          const fileName = `photo_${Date.now()}_${Math.floor(Math.random() * 10000)}.${ext}`;
          const filePath = path.join(UPLOADS_DIR, fileName);
          fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));
          photoPath = `/uploads/${fileName}`;
        }
      } catch (imgErr) {
        console.error('Error saving uploaded photo:', imgErr);
      }
    }

    // Create unique submission record
    const newSubmission = {
      id: `SUB_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      submittedAt: new Date().toISOString(),
      submittedAtFormatted: new Date().toLocaleString('mr-IN', { timeZone: 'Asia/Kolkata' }),
      candidateType: candidateType || 'वधू',
      name: name.trim(),
      dob: dob ? dob.trim() : '',
      tob: tob ? tob.trim() : '',
      pob: pob ? pob.trim() : '',
      height: height ? height.trim() : '',
      gotra: gotra ? gotra.trim() : '',
      rashi: rashi ? rashi.trim() : '',
      education: education ? education.trim() : '',
      profession: profession ? profession.trim() : '',
      income: income ? income.trim() : '',
      parentsName: parentsName ? parentsName.trim() : '',
      address: address ? address.trim() : '',
      maternalUncleName: maternalUncleName ? maternalUncleName.trim() : '',
      maternalUncleAddress: maternalUncleAddress ? maternalUncleAddress.trim() : '',
      expectations: expectations ? expectations.trim() : '',
      contactPhone: contactPhone.trim(),
      informantName: informantName ? informantName.trim() : '',
      informantRelation: informantRelation ? informantRelation.trim() : '',
      informantPhone: informantPhone ? informantPhone.trim() : '',
      photoPath: photoPath || null,
    };

    // Read existing data and append
    const fileData = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
    const submissions = JSON.parse(fileData || '[]');
    submissions.unshift(newSubmission); // Latest submissions first

    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(submissions, null, 2), 'utf-8');

    return NextResponse.json({
      success: true,
      message: 'अर्ज माहिती बॅकएंड सर्व्हरवर यशस्वीरीत्या जतन झाली!',
      submissionId: newSubmission.id,
      record: newSubmission,
    });
  } catch (error) {
    console.error('Error saving submission to backend:', error);
    return NextResponse.json(
      { success: false, error: 'सर्व्हरमध्ये डेटा जतन करताना त्रुटी आली.' },
      { status: 500 }
    );
  }
}

// DELETE: Delete a specific submission by ID or clear all
export async function DELETE(req: NextRequest) {
  try {
    ensureDirectories();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const clearAll = searchParams.get('clearAll');

    const fileData = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
    let submissions = JSON.parse(fileData || '[]');

    if (clearAll === 'true') {
      submissions = [];
      fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([], null, 2), 'utf-8');
      return NextResponse.json({ success: true, message: 'सर्व डेटा यशस्वीरीत्या डिलीट करण्यात आला.' });
    }

    if (!id) {
      return NextResponse.json({ success: false, error: 'कृपया डिलीट करण्यासाठी ID निवडा.' }, { status: 400 });
    }

    const filtered = submissions.filter((item: { id: string }) => item.id !== id);
    if (filtered.length === submissions.length) {
      return NextResponse.json({ success: false, error: 'रेकॉर्ड सापडला नाही.' }, { status: 404 });
    }

    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(filtered, null, 2), 'utf-8');

    return NextResponse.json({
      success: true,
      message: `अर्ज (${id}) डिलीट झाला.`,
      remainingCount: filtered.length,
    });
  } catch (error) {
    console.error('Error deleting submission:', error);
    return NextResponse.json({ success: false, error: 'डेटा डिलीट करताना त्रुटी आली.' }, { status: 500 });
  }
}
