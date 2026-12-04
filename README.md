# SAFEN Website

The official marketing and early access website for **SAFEN** (Safe Nigeria. A Safer You.), a personal safety and emergency alert platform built for everyday life in Nigeria.

This project lives in its own repository, separate from the SAFEN mobile app, so the public website can be updated and deployed independently.

---

## What This Website Includes

- **Hero & App Preview:** Introduces SAFEN with direct links to the live waitlist and an interactive preview of the SAFEN mobile app screens (Home, Update, Report, Network, and Profile).
- **How SAFEN Works:** A simple 3 step walkthrough showing how users activate an alert, notify trusted contacts, and coordinate help.
- **Core Features:** Highlights one swipe SOS, reliable alerts on weak networks, private or community help, Safe Check In timers, and local safety updates.
- **SAFEN Panic Button:** Introduces the upcoming wearable button with a link to join the early access waitlist.
- **Why SAFEN & FAQ:** Plain answers to common questions about privacy, coverage across Nigeria, and availability.
- **Customer Support, Feedback & Partnerships:** A built in contact modal and footer links so visitors, partners, and users can reach the team directly.
- **Legal Pages:** Built in views for Privacy Policy, Terms & Conditions, and Emergency Safety Disclaimer.

---

## Project Structure

```text
safen-website/
├── public/
│   ├── image.png          # Original SAFEN emblem
│   ├── logo-tight.png     # Cropped emblem for header, footer, and phone preview
│   ├── og-preview.png     # Social sharing preview image
│   ├── robots.txt         # Search engine indexing rules
│   ├── sitemap.xml        # Search engine sitemap
│   └── tab-icon.png       # Browser tab icon with white circle background
├── src/
│   ├── components/
│   │   ├── hero/          # Hero section and dual phone preview
│   │   ├── layout/        # Sticky navigation bar and footer
│   │   ├── modals/        # Support/feedback form and legal document viewer
│   │   ├── sections/      # How It Works, Features, Device, Why SAFEN, FAQ, CTA
│   │   └── ui/            # Reusable buttons, logo, modal shell, and error boundary
│   ├── config/
│   │   └── siteConfig.ts  # Waitlist links, support email, social links, and images
│   ├── data/
│   │   ├── landingData.ts # All page headings, cards, and FAQ text
│   │   └── legalData.ts   # Privacy Policy, Terms, and Safety Disclaimer text
│   ├── hooks/             # Scroll reveal, active section, modal focus trap, form logic
│   ├── utils/             # Input sanitization and safe URL checks
│   ├── App.tsx            # Main page layout and modal state
│   ├── index.css          # Base styles and scroll animations
│   └── main.tsx           # Application entry point
├── index.html             # Page title, search keywords, and social meta tags
├── package.json           # Project scripts and dependencies
├── tailwind.config.js     # Brand colors, fonts, and animation settings
└── vite.config.ts         # Build configuration
```

---

## Quick Setup & Local Preview

Make sure you have **Node.js** installed on your computer, then run these commands in your terminal:

```bash
# 1. Move into the project folder
cd safen-website

# 2. Install dependencies
npm install

# 3. Start the local preview server
npm run dev
```

Once it starts, open the local address shown in your terminal (usually `http://localhost:5173`) in your browser.

---

## Common Commands

```bash
# Check for TypeScript errors
npx tsc --noEmit --skipLibCheck

# Build the production website into the dist/ folder
npm run build

# Preview the production build locally
npm run preview
```

---

## How to Update Links, Emails, and Images

Most day to day updates can be made in one file: `src/config/siteConfig.ts`.

- **Waitlist links:** Update `waitlistUrl` or `hardwareWaitlistUrl`.
- **Support & partnership email:** Update `supportEmail` and `partnersEmail`.
- **Direct form submissions:** Paste a Formspree or Web3Forms URL into `supportFormEndpoint` if you want messages sent in the background instead of opening the visitor's email app.
- **Custom screenshots or hardware renders:** Drop your images into `public/` and add their paths under `media` in `src/config/siteConfig.ts`.

To update page copy or FAQ answers, edit `src/data/landingData.ts`. To update legal text, edit `src/data/legalData.ts`.

---

## Deployment

This website builds into static files in the `dist/` folder and can be hosted on Vercel, Netlify, Cloudflare Pages, or any static web host.

1. Connect the `SAFEN-2026/safen-website` repository to your hosting provider.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
