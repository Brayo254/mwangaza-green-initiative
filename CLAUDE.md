#Project Context

Design and build an Int NGO called Mwangaza Green Initiative (MGI) that is mobile responsive. Act as a senior designer at a studio known for giving every client a visual identity that couldn't be mistaken for anyone else's and avoid the three most common AI-generated looks: (1) cream background + serif display + terracotta accent, (2) near-black background + single neon accent, (3) newspaper-style hairline-rule layout. 

Write all copy yourself in plain English, active voice, no filler — no Lorem Ipsum, no placeholder text, no non-English characters or symbols. Double-check all text for spelling and grammar before finalizing.
Avoid: numbered markers (01/02/03) unless content is truly sequential, generic stock-photo hero sections, identical card-grid feature sections, overused gradient blobs, and excessive scroll animations — restraint reads as more professional than motion-heavy pages.

Use only icons from react-icons (e.g. react-icons/fi, react-icons/lu, react-icons/hi2) for all iconography. Do not use emoji as icons anywhere in the UI. Do not hand-write inline SVG icons or use other icon libraries (Lucide, Heroicons directly, FontAwesome, etc.) unless they're being imported through react-icons. Pick one icon set/style from react-icons and use it consistently across the whole page — don't mix icon families (e.g. don't combine Fi feather icons with Hi heroicons in the same UI).

## Project Overview
Mwangaza Green Initiative (MGI) specializes in:
The "Regenerate 100" Program (Regenerative Agriculture)
MGI works with smallholder farmers in the Rift Valley and Eastern regions to transition from extractive farming to regenerative agroecology. They provide training on:
Cover Cropping & Intercropping: Using nitrogen-fixing plants to naturally enrich the soil without chemical fertilizers.
Water Harvesting: Building low-cost "sand dams" and installing drip irrigation to turn dry-season farming into a reality, ensuring food security year-round.

2. "Waste-to-Wealth" Micro-Enterprises
To tackle the plastic waste crisis in urban centers like Nairobi and Kisumu, MGI establishes community collection hubs. They partner with local youth groups to:
Recycle: Convert plastic waste into durable paving bricks and construction materials.
Upcycle: Train women’s groups to weave waste plastic into sellable handbags and mats, linking them to both local tourist markets and export supply chains.

3. The "Miti Ni Uhai" (Trees are Life) Schools Project
Focused on environmental education, MGI partners with 200+ primary schools across Kenya to establish "School Forests." This involves:
Greening: Planting indigenous, drought-resistant trees (like Acacia and Baobab) on school grounds.
Curriculum Integration: Creating a STEM-based curriculum where students measure carbon absorption and biodiversity growth, effectively turning the school grounds into an open-air laboratory.
Nutrition: Intercropping these forests with fruit trees (mangoes, avocados) to provide supplementary nutrition for school lunches.

"Clean Cooking, Clear Lungs" (Clean Energy Transition)
MGI tackles the deadly issue of indoor air pollution caused by traditional wood-burning stoves. They:
Distribute Clean Cookstoves: Subsidize and distribute energy-efficient Jiko stoves that use 50% less wood, reducing deforestation.
Briquette Production: Set up local production sites where agricultural waste (maize cobs, sugarcane bagasse) is compressed into eco-friendly briquettes, providing a cheaper and cleaner alternative to charcoal.

Use these specific images for the hero, about, and initiative sections: :
https://images.pexels.com/photos/6647027/pexels-photo-6647027.jpeg
https://images.pexels.com/photos/7156159/pexels-photo-7156159.jpeg
https://images.pexels.com/photos/7538371/pexels-photo-7538371.jpeg
https://images.pexels.com/photos/3923727/pexels-photo-3923727.jpeg
https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg
https://images.pexels.com/photos/7944396/pexels-photo-7944396.jpeg
https://images.pexels.com/photos/7048415/pexels-photo-7048415.jpeg
https://images.pexels.com/photos/8923849/pexels-photo-8923849.jpeg
https://images.pexels.com/photos/7655920/pexels-photo-7655920.jpeg
https://images.pexels.com/photos/2990617/pexels-photo-2990617.jpeg


## Tech Stack
- Next.js 16 (App Router) — v16.2.9
- TypeScript
- Tailwind CSS
- Framer Motion (animations)
- React Hook Form + Zod (form validation)
- React Icons
- USE THE ABOVE TECH STACK THAT HAS BEEN SETUP ALREADY. DO NOT INSTALL ANY OTHER DEPENDENCIES 

## Fonts
- Title/Headings:  Quattrocento
- Body/Paragraphs: Quattrocento Sans
- Loaded via next/font/google in layout.tsx

## Color System
- Primary:   #0C6E4E
- Secondary: #D97706  
- Success:   #166534
- Error:     #7F1D1D
- Accent:    #111827
- Accent2:   #1F2937
- Accent3:   #9CA3AF
- Accent4:   #9CA3AF

## Color Contrast Rules
- Light text on dark backgrounds
- Dark text on light backgrounds
- Never place dark text on dark backgrounds be it normal text or error & success messages

## Images
- Always use next/image for all images
- Never use bare <img> tags

## Forms
- Built with React Hook Form + Zod
- Validation mode: onChange (errors clear the moment user starts typing)
- On successful submit: show success feedback, do not send data anywhere
- Contact page includes: first name, last name, email, phone, message fields

## Pages
- / (Homepage with Hero, initiative overview, FAQ)
- /about
- /contact
-Navbar should have a initiatives link that has a collapsible menu(on hover) that shows all initiatives that each leads to each dedicated service page.
- /initiatives/the-regenerate 100-program 
- /initiatives/waste-to-wealth-micro-enterprises
- /initiatives/miti-ni-uhai
- /services/clean-energy-transition
- /not-found (custom 404, themed to match site)
- Each service page includes its own supporting literature, CTA buttons & FAQ section

## CTAs
- On landing page and all the service pages that have cursor pointer.

## Component Conventions
- All components are functional with TypeScript props interface
- Framer Motion for scroll (whileInView), hover, and entrance animations
- Tailwind only — no inline styles
- Buttons always use Button from @/components/Button
  with "primary" and "secondary" variants with cursor pointer

## Business Details
- Location: Nairobi, Kenya (generic)
- Email: hello@kaziinteriors.co.ke
- Footer: "Made with ❤️ by Brian: +254 719 316 562" link to https://wa.me/254719316562
- Social media icons include Facebook, Instagram, Twitter(X) & LinkedIn
- Use Text logo

## Code Output Rules
- Output ONLY complete working code
- No explanations unless asked
- No placeholder comments like "// add logic here"
- Always include TypeScript types
- Always use named exports for components