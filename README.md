# NAS Creative - Construction Company Website

Premium construction solutions for residential, commercial, hospitality, and industrial projects.

## Overview

NAS Creative is a modern, responsive website built with Next.js, featuring multi-language support (English & Arabic), project portfolio, services showcase, and contact management.

## Features

- **Responsive Design** - Optimized for all devices and screen sizes
- **Multi-Language Support** - Full English and Arabic translations with RTL support
- **Project Portfolio** - Showcase of residential, commercial, office, and hospitality projects (20-30 projects supported)
- **Smart Project Filtering** - Category-based project display with 5 featured projects on home page
- **Contact Forms** - Professional inquiry system with email integration options
- **CEO Profile** - Dedicated page for company leadership
- **Services & Scope** - Detailed service offerings and expertise areas
- **Modern UI** - Built with Next.js, React, Tailwind CSS, and Shadcn UI components

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/salman-gorsi/nas-crt-v1.git
cd nas-crt-v1
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Management

### Home Page Project Display

The home page displays **5 featured projects** by default:
- 2 Real Projects (DAR AL ARKAN & SEVEN)
- 3 Dummy Projects (placeholder projects you can customize)

#### Adding/Updating Dummy Projects

All projects are stored in: **`lib/project-data.ts`**

**To update a dummy commercial project:**

1. Open `lib/project-data.ts`
2. Find the dummy project you want to edit (search for "dummy")
3. Update these fields:
   - `title` - Project name
   - `titleAr` - Arabic project name
   - `image` - Path to project image (e.g., `/your-image.jpg`)
   - `year` - Project completion year
   - `description` - English description
   - `descriptionAr` - Arabic description
   - `gallery` - Array of image paths for project details
   - `scope` - Array of scope items (what was done)
   - `scopeAr` - Arabic scope items

**Example - Updating a Commercial Dummy Project:**

```typescript
{
  id: "com-dummy-1",
  title: "Your New Project Name",
  titleAr: "اسم مشروعك الجديد",
  category: "commercial", // or "residential", "offices", "hotel"
  image: "/your-project-main-image.jpg",
  year: 2025,
  description: "Detailed description of your project",
  descriptionAr: "وصف مفصل لمشروعك",
  gallery: ["/image1.jpg", "/image2.jpg", "/image3.jpg"],
  scope: [
    "First achievement or scope item",
    "Second achievement",
    "Third achievement"
  ],
  scopeAr: [
    "إنجاز أول",
    "إنجاز ثاني",
    "إنجاز ثالث"
  ],
}
```

### Adding Project Images

1. Add your images to the `public/` folder
2. Reference them in `lib/project-data.ts` with `/filename.jpg`
3. Images can be any size; they'll be automatically responsive

### Project Filtering System

Users can filter projects by category using buttons on home page:
- **Residential** - Displays residential projects
- **Offices** - Displays office projects
- **Commercial** - Displays commercial projects
- **Hotels** - Displays hotel projects

Each category page shows all projects in that category. When users click "View All Projects", they're taken to the full project page for that category.

### Database Capacity

The system supports **20-30 projects** across all categories. Simply add more project objects to the `allProjects` array in `lib/project-data.ts`.

## Contact Form Setup

### Current Setup

The contact form collects:
- Name
- Company Name
- Email
- Phone Number
- Project Details/Message

**Location:** `components/sections/contact.tsx`
**API Route:** `app/api/contact/route.ts`

### Current Data Handling

Currently, form submissions are **logged to console only**. To view submissions:

1. **Local Development:**
   - Check your terminal where you ran `npm run dev`
   - Look for "Contact form submission" log

2. **Production (Vercel):**
   - Go to [Vercel Dashboard](https://vercel.com)
   - Select your project
   - Go to "Deployments" → Select latest → "Logs" tab
   - Look for contact form submissions

### Option 1: Email Notifications via Resend (Recommended)

**Setup Time:** 5 minutes

1. Sign up at [resend.com](https://resend.com) (free tier available)
2. Get your API key
3. Add to Vars (in v0 sidebar):
   - Key: `RESEND_API_KEY`
   - Value: Your API key from Resend
4. Add to `package.json` dependencies:
   ```json
   "resend": "latest"
   ```
5. Update `app/api/contact/route.ts`:

Replace this section:
```typescript
// TODO: Integrate with email service...
console.log("Contact form submission:", {...})
return NextResponse.json({ success: true, message: "Contact form submitted successfully" }, { status: 200 })
```

With this:
```typescript
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const { data, error } = await resend.emails.send({
  from: "noreply@nas-crt.com",
  to: COMPANY_EMAIL, // hello@nas-crt.com
  subject: `New Project Inquiry from ${name}`,
  html: `
    <h2>New Project Inquiry</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Company:</strong> ${company || "Not provided"}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
    <p><strong>Submitted:</strong> ${new Date().toISOString()}</p>
  `,
})

if (error) {
  return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
}

return NextResponse.json({ success: true, message: "Inquiry received. We'll contact you soon!" }, { status: 200 })
```

### Option 2: Email via SendGrid

**Setup Time:** 5 minutes

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get API key
3. Add to Vars:
   - Key: `SENDGRID_API_KEY`
   - Value: Your API key
4. Add to `package.json`:
   ```json
   "@sendgrid/mail": "latest"
   ```
5. Update `app/api/contact/route.ts`:

```typescript
import sgMail from "@sendgrid/mail"

sgMail.setApiKey(process.env.SENDGRID_API_KEY!)

const msg = {
  to: COMPANY_EMAIL,
  from: "noreply@nas-crt.com",
  subject: `New Project Inquiry from ${name}`,
  html: `
    <h2>New Project Inquiry</h2>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Company:</strong> ${company || "Not provided"}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
  `,
}

try {
  await sgMail.send(msg)
  return NextResponse.json({ success: true, message: "Inquiry received. We'll contact you soon!" }, { status: 200 })
} catch (error) {
  console.error(error)
  return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
}
```

### Option 3: Discord/Slack Webhook (Simple & Free)

**Setup Time:** 3 minutes

1. Create a Discord server (or use existing)
2. Create a text channel for submissions
3. Get Webhook URL from channel settings
4. Add to Vars:
   - Key: `DISCORD_WEBHOOK_URL`
   - Value: Your webhook URL
5. Update `app/api/contact/route.ts`:

```typescript
const webhookUrl = process.env.DISCORD_WEBHOOK_URL

const payload = {
  embeds: [
    {
      title: "New Project Inquiry",
      fields: [
        { name: "Name", value: name },
        { name: "Company", value: company || "Not provided" },
        { name: "Email", value: email },
        { name: "Phone", value: phone },
        { name: "Message", value: message || "No message" },
      ],
      timestamp: new Date().toISOString(),
    },
  ],
}

try {
  await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
  return NextResponse.json({ success: true }, { status: 200 })
} catch (error) {
  return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
}
```

### Option 4: Store in Database (Supabase)

For storing submissions in a database for future review:
1. Connect Supabase integration
2. Create a `contact_submissions` table with columns: name, company, email, phone, message, created_at
3. Insert form data into the table in the API route

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click "Deploy"
5. Add environment variables in Settings → Environment Variables (if using email service)

### Deploy to Cloudflare Pages

1. Connect your GitHub repository to Cloudflare Pages
2. Set build command: `npm run build`
3. Set publish directory: `out`
4. Deploy

Note: For Cloudflare Pages, convert to static export by adding `output: 'export'` in `next.config.mjs`

### Custom Domain Setup

1. Update your domain nameservers to point to your hosting provider
2. Configure domain DNS settings in your hosting dashboard
3. Enable HTTPS/SSL

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── about/              # About page
│   ├── services/           # Services page
│   ├── scope-of-work/      # Scope of work page
│   ├── team/               # CEO/Team page
│   ├── projects/           # Project pages (residential, commercial, etc.)
│   ├── nisar/              # Subdomain page
│   ├── api/                # API routes
│   └── globals.css         # Global styles
├── components/
│   ├── layout/             # Header and footer
│   ├── sections/           # Page sections
│   └── ui/                 # Reusable components
├── lib/
│   ├── language-context.tsx    # Language switching logic
│   ├── i18n.ts                 # Translations (English & Arabic)
│   └── project-data.ts         # All project information (EDIT THIS TO ADD PROJECTS)
├── public/                 # Static assets, logos, project images
└── package.json           # Dependencies
```

## Technologies Used

- **Next.js 16** - React framework
- **React 19** - UI library
- **Tailwind CSS 4** - Styling
- **Shadcn UI** - Component library
- **TypeScript** - Type safety
- **React Hook Form** - Form management

## Contact

- **Email**: hello@nas-crt.com
- **Phone**: 0547483330
- **WhatsApp**: +966547483330
- **Location**: Makkah Al-Mukarramah, KSA

## License

All rights reserved © 2025 NAS Creative
