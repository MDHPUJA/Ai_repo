import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/auth';
import { query } from '@/lib/db';
import { statusSchema } from '@/lib/validation';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const parsed = statusSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid status', issues: parsed.error.flatten() }, { status: 400 });
  }

  await query('UPDATE bookings SET status = :status WHERE id = :id', { status: parsed.data.status, id: Number(id) });
  return NextResponse.json({ success: true, id: Number(id), status: parsed.data.status });
}
