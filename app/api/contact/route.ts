import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/auth';
import { query } from '@/lib/db';
import { inquirySchema } from '@/lib/validation';

type InquiryRow = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  status: string;
  created_at: string;
};

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const inquiries = await query<InquiryRow[]>('SELECT * FROM inquiries ORDER BY created_at DESC LIMIT 200');
  return NextResponse.json({ inquiries });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const parsed = inquirySchema.safeParse({
    name: String(formData.get('name') || ''),
    email: String(formData.get('email') || ''),
    phone: String(formData.get('phone') || ''),
    message: String(formData.get('message') || '')
  });

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid inquiry', issues: parsed.error.flatten() }, { status: 400 });
  }

  await query(
    'INSERT INTO inquiries (name, email, phone, message, status) VALUES (:name, :email, :phone, :message, "new")',
    { ...parsed.data, phone: parsed.data.phone || null }
  );

  return NextResponse.json({ success: true, message: 'Inquiry received. Our team will contact you shortly.' }, { status: 201 });
}
