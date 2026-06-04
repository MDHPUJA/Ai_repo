import { z } from 'zod';

export const bookingSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  vehicleMake: z.string().min(1),
  vehicleModel: z.string().min(1),
  vehicleYear: z.string().min(4).max(4),
  serviceType: z.string().min(1),
  damageDescription: z.string().min(10),
  preferredDate: z.string().min(8)
});

export const inquirySchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7).optional().or(z.literal('')),
  message: z.string().min(10)
});

export const statusSchema = z.object({
  status: z.enum(['new', 'confirmed', 'in_progress', 'completed', 'cancelled'])
});
