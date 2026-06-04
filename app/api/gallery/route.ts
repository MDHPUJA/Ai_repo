import { NextRequest, NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';
import { isAdminRequest } from '@/lib/auth';
import { uploadImage } from '@/lib/cloudinary';
import { query } from '@/lib/db';

type GalleryRow = {
  id: number;
  title: string;
  before_image_url: string;
  after_image_url: string;
  before_public_id: string;
  after_public_id: string;
  sort_order: number;
  created_at: string;
};

export async function GET() {
  const images = await query<GalleryRow[]>('SELECT * FROM gallery_images ORDER BY sort_order ASC, created_at DESC');
  return NextResponse.json({ images });
}

export async function POST(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const formData = await request.formData();
  const title = String(formData.get('title') || 'Repair transformation');
  const before = formData.get('before');
  const after = formData.get('after');

  if (!(before instanceof File) || !(after instanceof File)) {
    return NextResponse.json({ error: 'Before and after images are required' }, { status: 400 });
  }

  const [beforeUpload, afterUpload] = await Promise.all([uploadImage(before, 'garage-repairs/gallery'), uploadImage(after, 'garage-repairs/gallery')]);

  const result = await query<{ insertId: number }>(
    `INSERT INTO gallery_images (title, before_image_url, after_image_url, before_public_id, after_public_id, sort_order)
     VALUES (:title, :beforeUrl, :afterUrl, :beforePublicId, :afterPublicId, :sortOrder)`,
    { title, beforeUrl: beforeUpload.secure_url, afterUrl: afterUpload.secure_url, beforePublicId: beforeUpload.public_id, afterPublicId: afterUpload.public_id, sortOrder: Number(formData.get('sortOrder') || 0) }
  );

  return NextResponse.json({ success: true, id: result.insertId }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const id = Number(request.nextUrl.searchParams.get('id'));
  const rows = await query<GalleryRow[]>('SELECT * FROM gallery_images WHERE id = :id', { id });
  const image = rows[0];

  if (!image) {
    return NextResponse.json({ error: 'Gallery image not found' }, { status: 404 });
  }

  await Promise.allSettled([cloudinary.uploader.destroy(image.before_public_id), cloudinary.uploader.destroy(image.after_public_id)]);
  await query('DELETE FROM gallery_images WHERE id = :id', { id });

  return NextResponse.json({ success: true });
}
