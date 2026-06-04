# Precision Auto Body Studio

A production-ready Next.js garage service booking website for car denting, painting, rust treatment, scratch removal, and body repair.

## Features

- Premium dark/white automotive brand design built with Tailwind CSS.
- SEO metadata for service discovery and social sharing.
- Home, Services, Booking, Gallery, Warranty, Contact, and Admin pages.
- Booking form with customer information, vehicle details, damage description, image upload, preferred appointment date, and JSON confirmation response.
- MySQL-backed bookings, booking images, gallery images, and contact inquiries.
- Cloudinary uploads for booking damage photos and before/after gallery images.
- Secured admin API operations using an `x-admin-token` header.

## Folder structure

```text
app/
  api/
    bookings/route.ts              # Create/list bookings
    bookings/[id]/status/route.ts  # Update booking status
    contact/route.ts               # Create/list inquiries
    gallery/route.ts               # List/create/delete gallery images
  admin/page.tsx
  booking/page.tsx
  contact/page.tsx
  gallery/page.tsx
  services/page.tsx
  warranty/page.tsx
  layout.tsx
  page.tsx
components/
  ButtonLink.tsx
  Footer.tsx
  Header.tsx
lib/
  auth.ts
  cloudinary.ts
  content.ts
  db.ts
  validation.ts
database/
  schema.sql
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create environment variables:

   ```bash
   cp .env.example .env.local
   ```

3. Create the MySQL schema:

   ```bash
   mysql -u root -p < database/schema.sql
   ```

4. Add Cloudinary credentials and a strong admin token to `.env.local`.

5. Run the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000`.

## Admin API usage

Set `ADMIN_DASHBOARD_TOKEN` in `.env.local`, then send it with admin requests:

```bash
curl -H "x-admin-token: $ADMIN_DASHBOARD_TOKEN" http://localhost:3000/api/bookings
```

### Booking status update

```bash
curl -X PATCH \
  -H "content-type: application/json" \
  -H "x-admin-token: $ADMIN_DASHBOARD_TOKEN" \
  -d '{"status":"confirmed"}' \
  http://localhost:3000/api/bookings/1/status
```

### Gallery image upload

```bash
curl -X POST \
  -H "x-admin-token: $ADMIN_DASHBOARD_TOKEN" \
  -F "title=Quarter panel repair" \
  -F "before=@before.jpg" \
  -F "after=@after.jpg" \
  http://localhost:3000/api/gallery
```

## Production notes

- Use a managed MySQL database with TLS/network restrictions.
- Keep `ADMIN_DASHBOARD_TOKEN` secret and rotate it regularly.
- Configure `NEXT_PUBLIC_SITE_URL`, Google Maps embed URL, phone, and WhatsApp values for the real business.
- Cloudinary image transformations/CDN caching can be added for custom responsive image sizes.
