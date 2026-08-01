# MSG Home Services LLC

A full-stack Next.js website for an NHTD waiver agency.

## Included

- Public Home, About, Services, NHTD Waiver, Careers, and Contact pages
- Client inquiries and job applications stored in PostgreSQL through Prisma
- Automatic Resend email notifications for both forms
- Private admin login and dashboard
- Editable inquiry and job-application statuses
- Delete confirmation dialogs
- No resume uploads or cloud file storage required

## Business information

- Email: info@msghomeservices11.com
- Phone: (347) 722-5622
- Address: 88 E 161st St, Bronx, NY 10451

## Local setup

```bash
npm install
cp .env.example .env
```

Fill in `.env` with your actual Neon URL, admin credentials, session secret, and Resend API key.
For testing, `NOTIFICATION_EMAIL` is set to `gurprasad999@gmail.com`.

Update the database:

```bash
npm run db:push
```

Start the app:

```bash
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin`.

## Vercel environment variables

Add these to the Vercel project before deploying:

- `DATABASE_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `SESSION_SECRET`
- `RESEND_API_KEY`
- `NOTIFICATION_EMAIL` (`gurprasad999@gmail.com` while testing)
- `EMAIL_FROM` (`MSG Home Services <onboarding@resend.dev>` while testing)

Blob variables are no longer used and can be deleted from Vercel.

## Deploying updates

```bash
git add .
git commit -m "Update MSG Home Services website"
git push
```

Vercel will redeploy automatically.
