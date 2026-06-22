import { NextRequest, NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/auth';
import { uploadImage } from '@/lib/cloudinary';
import { query } from '@/lib/db';
import { bookingSchema } from '@/lib/validation';

type BookingRow = {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  vehicle_make: string;
  vehicle_model: string;
  vehicle_year: string;
  service_type: string;
  damage_description: string;
  preferred_date: string;
  status: string;
  created_at: string;
};

export async function GET(request: NextRequest) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const bookings = await query<BookingRow[]>('SELECT * FROM bookings ORDER BY created_at DESC LIMIT 200');
  return NextResponse.json({ bookings });
}

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const payload = {
    name: String(formData.get('name') || ''),
    email: String(formData.get('email') || ''),
    phone: String(formData.get('phone') || ''),
    vehicleMake: String(formData.get('vehicleMake') || ''),
    vehicleModel: String(formData.get('vehicleModel') || ''),
    vehicleYear: String(formData.get('vehicleYear') || ''),
    serviceType: String(formData.get('serviceType') || ''),
    damageDescription: String(formData.get('damageDescription') || ''),
    preferredDate: String(formData.get('preferredDate') || '')
  };

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid booking details', issues: parsed.error.flatten() }, { status: 400 });
  }

  const result = await query<{ insertId: number }>(
    `INSERT INTO bookings (customer_name, email, phone, vehicle_make, vehicle_model, vehicle_year, service_type, damage_description, preferred_date, status)
     VALUES (:name, :email, :phone, :vehicleMake, :vehicleModel, :vehicleYear, :serviceType, :damageDescription, :preferredDate, 'new')`,
    parsed.data
  );

  const bookingId = result.insertId;
  const files = formData.getAll('images').filter((item): item is File => item instanceof File && item.size > 0);

  await Promise.all(
    files.map(async (file) => {
      const uploaded = await uploadImage(file, `${process.env.CLOUDINARY_FOLDER || 'garage-repairs'}/bookings/${bookingId}`);
      await query(
        'INSERT INTO booking_images (booking_id, image_url, cloudinary_public_id) VALUES (:bookingId, :imageUrl, :publicId)',
        { bookingId, imageUrl: uploaded.secure_url, publicId: uploaded.public_id }
      );
    })
  );

  return NextResponse.json({ success: true, bookingId, message: 'Booking request received. We will confirm pricing and appointment availability shortly.' }, { status: 201 });
}
