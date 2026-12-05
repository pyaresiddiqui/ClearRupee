# ClearRupee — Digital Financial Services

A premium, enterprise-grade fintech marketing website for **ClearRupee**, built
with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Recharts and
Lucide icons.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS** (custom emerald brand system — strictly no blue)
- **Framer Motion** (scroll reveal, micro-interactions)
- **Recharts** (analytics dashboard charts)
- **Lucide React** (icons)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Production build

```bash
npm run build
npm run start
```

## Contact form (important)

The enquiry form submits for real via [Web3Forms](https://web3forms.com) and
**never shows a false success message**. To enable submissions:

1. Create a free Web3Forms access key (use `clearrupee@gmail.com` so enquiries
   are delivered to that inbox).
2. Open `.env.local` and set:

   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-access-key-here
   ```

3. Restart the dev server.

Until the key is set, the form validates input and shows an honest message asking
visitors to email directly — it will not pretend a submission succeeded.

## Project structure

```
src/
  app/                 # Routes (Home, About, Solutions, Products, Industries,
                       #   Contact, FAQ, Resources, Privacy, Terms, Refund)
  components/
    layout/            # Navbar, Footer
    ui/                # Logo, Button, Reveal, SectionHeading, Counter, PageHeader
    home/              # Home-page sections (Hero, Analytics dashboard, etc.)
    charts/            # Recharts chart components
    contact/           # ContactForm
    legal/             # PolicyLayout
  lib/                 # site.ts (official business info), nav.ts, content.ts,
                       #   dashboard-data.ts (illustrative demo data)
public/                # Logo assets
```

## Brand & content notes

- The **official ClearRupee logo** is used as supplied (`public/logo-clearrupee.webp`
  and `public/clearrupee-mark.png`). On the dark footer it is placed on a clean
  white chip so the original artwork is preserved.
- Official business details live in `src/lib/site.ts` — including the GSTIN,
  which must not be changed.
- **Dashboard figures are clearly labelled illustrative demo data.**
- **Testimonials are editable placeholders** — replace with verified, attributable
  customer feedback (with permission) before publishing.
- **Solution/product categories** describe focus areas. Publish only the services
  the business actually provides or is authorized to provide; hide the rest.
- The site makes **no certification or regulatory claims** (e.g. PCI DSS, RBI, ISO).
  Add such claims only if independently verified and applicable.
- **Legal pages** (Privacy, Terms, Refund) are general templates — review and adapt
  them with appropriate legal advice before going live.

## Customising

- Colours & design tokens: `tailwind.config.ts`
- Navigation: `src/lib/nav.ts`
- Marketing copy & data: `src/lib/content.ts`
- Company info: `src/lib/site.ts`

---

© 2026 ClearRupee. All Rights Reserved.
