# PRODUCT REQUIREMENTS DOCUMENT (PRD) & AI AGENT VIBE CODING PROMPT
**Project:** Personal Portfolio Website — Ilham Purwanto, S.H.  
**Tech Stack:** React (Vite), Tailwind CSS, Framer Motion / GSAP (via React Bits & Emil Kowalski UI Skills)  
**Design Direction:** Editorial Dark Luxury, Brutalist-Minimalist Legal & Corporate Aesthetic  

---

## 🤖 SYSTEM PROMPT FOR AI AGENT (COPY & PASTE THIS SECTION TO START)

> **Role:** You are an Expert Senior Frontend Engineer & UI/UX Motion Designer specializing in luxury editorial web design and micro-interactions.
> 
> **Task:** Build a high-craft, static personal portfolio website for **Ilham Purwanto, S.H.** using **React** and **Tailwind CSS** based on the exact specifications, content, design system, and animation guidelines in this document.
> 
> **Mandatory Tooling & Motion Skills Integration:**
> 1. **React Bits MCP (`https://reactbits.dev/get-started/mcp`):** Use React Bits components/primitives for high-impact kinetic typography, infinite running marquees/velocity text, spotlight cards, and subtle background grids/aurora effects.
> 2. **Emil Kowalski Animation Principles (`https://github.com/emilkowalski/skills`):** Strictly adhere to Emil Kowalski's UI motion guidelines:
>    - Use custom spring physics and snappy easing curves (e.g., `cubic-bezier(0.22, 1, 0.36, 1)` or `cubic-bezier(0.16, 1, 0.3, 1)`).
>    - Keep UI transitions fast, purposeful, and interruptible (150ms–350ms for hover/micro-interactions; 500ms–700ms for scroll reveals).
>    - Avoid bouncy, sluggish, or gratuitous animations. Every motion must reinforce hierarchy, tactile feedback, and editorial authority.
>    - Respect `prefers-reduced-motion`.
> 
> **Execution Rules:**
> - Follow the visual aesthetic strictly: Pitch-black canvas (`#0A0A0A`), warm gold/ochre accents (`#D4A359` / `#C69249`), crisp off-white primary typography (`#F5F5F0`), muted slate/zinc secondary typography (`#6B6B6B`), ultra-thin architectural borders (`1px solid rgba(255,255,255,0.1)`), and oversized editorial display typography.
> - Ensure 100% responsiveness across mobile, tablet, and desktop.
> - Populate the site with the exact CV data provided below—do not use Lorem Ipsum.

---

## 1. VISUAL DESIGN SYSTEM & TASTE REFERENCE

Based on the uploaded design reference (*Adrian Vale Legal Editorial Style*), translate the aesthetic into Ilham Purwanto’s personal brand:

### 1.1 Color Palette
- **Primary Background:** `#0A0A0A` (Deep Obsidian Black)
- **Secondary / Card Surface:** `#111111` with subtle hover state `#161616`
- **Primary Accent (Editorial Gold):** `#D49B4B` / `#C89243` (Used for section eyebrows, key title highlights, active states, and primary CTA accents)
- **Text Primary:** `#F4F4F0` (Warm Off-White)
- **Text Secondary / Muted Display:** `#5E5E5E` (Used for two-tone staggered editorial headlines, e.g., top line in `#F4F4F0`, second line in `#5E5E5E`)
- **Text Body:** `#A3A3A3`
- **Borders & Dividers:** `rgba(255, 255, 255, 0.08)` (1px hairline architectural grid lines)

### 1.2 Typography
- **Display Font (Headings):** `'Plus Jakarta Sans'`, `'Inter'`, or `'Syne'` — Tight letter-spacing (`-0.03em`), uppercase for major section headers, bold/semibold weights.
- **Body Font:** `'Inter'` or `'DM Sans'` — Clean readability, relaxed line-height (`1.6`).
- **Monospace / Eyebrow Labels:** `'JetBrains Mono'` — Uppercase, wide tracking (`0.15em`), `11px–12px`, formatted like `( / SECTION LABEL / )`.
- **Two-Tone Editorial Heading Pattern:** Mimic the reference's signature heading style where the first 1–2 lines are highlighted in `#D49B4B` or `#F4F4F0`, and the trailing lines fade into `#5E5E5E` with slight horizontal indentation.

### 1.3 Layout & Architectural Grid
- Max container width: `1360px` with generous vertical section padding (`py-24` to `py-32`).
- Use subtle vertical grid lines and bordered bento/columnar cards (`border-white/10`) reminiscent of modern legal & architectural firms.

---

## 2. WEBSITE SECTIONS & CONTENT ARCHITECTURE

### 2.1 Navbar (Sticky Glassmorphic Topbar)
- **Layout:** Minimalist floating/sticky bar with subtle backdrop blur (`bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10`).
- **Left:** Monogram icon + `ILHAM PURWANTO, S.H.` (Uppercase, crisp tracking).
- **Center (Desktop):** Navigation links (`EXPERIENCE`, `EDUCATION`, `ORGANIZATION`, `PUBLICATION`, `SKILLS`, `CONTACT`) inside a subtle pill container or clean horizontal list with Emil Kowalski-style magnetic/underline hover transitions.
- **Right:** Quick action link `GET IN TOUCH →` or `DOWNLOAD CV ↓`.
- **Mobile:** Smooth animated drawer/modal menu.

### 2.2 Hero Section
- **Visual Composition:** Full-bleed dark editorial portrait layout inspired by the reference hero.
  - High-contrast dark studio portrait placeholder (`/assets/ilham-portrait.jpg` — include clean fallback styling with dark vignette gradient overlays `from-[#0A0A0A] via-transparent to-[#0A0A0A]` so text remains 100% legible).
- **Kinetic Running Text (React Bits Integration):**
  - Implement **multiple layered horizontal running text / ScrollVelocity marquees** (via React Bits `ScrollVelocity` / `CurvedLoop` / `Marquee`) cutting across the mid-lower section of the hero in opposite directions:
    - *Row 1 (Primary Role):* `BACHELOR OF LAWS (S.H.) • LEGAL & COMPLIANCE ANALYST • HR OPERATIONS •`
    - *Row 2 (Specializations - Outlined/Muted Gold):* `REGULATORY COMPLIANCE • LEGAL DRAFTING • SOP EVALUATION • LITIGATION SUPPORT • LEGAL RESEARCH •`
- **Hero Main Headline (Bottom-Left Anchored):**
  - Eyebrow: `( / LEGAL, COMPLIANCE & HR OPERATIONS / )`
  - Headline:
    - Line 1 (`#F4F4F0`): `PRECISION IN REGULATORY`
    - Line 2 (`#D49B4B`): `COMPLIANCE & LEGAL OPERATIONS`
- **Summary Paragraph & CTAs (Below Hero Visual / Integrated Editorial Split):**
  - **Summary Text:**
    > "Bachelor of Laws (S.H.) graduate from University of Swadaya Gunung Jati with dual-sector experience in regulatory compliance, legal drafting, and HR administration across government and private legal practice. Proven track record in evaluating personnel SOPs and supporting institutional compliance as an HR & Legal Analyst at Badan Pusat Statistik (BPS) Provinsi DKI Jakarta, alongside hands-on litigation support and legal review at MRWP Law Firm. Backed by published international research in criminal procedure law, bringing sharp analytical rigor to corporate legal, compliance, or HR operations roles."
  - **Shortcut Buttons (Emil Kowalski tactile press & spring hover):**
    1. **Primary Button:** `DOWNLOAD CV` (Triggers download of `/CV_ILHAM_PURWANTO.pdf` with a subtle download icon animation).
    2. **Secondary Button:** `CONTACT ME →` (Smooth scrolls to `#contact` section).

### 2.3 Experience Section (`#experience`)
- **Section Eyebrow:** `( / PROFESSIONAL EXPERIENCE / )`
- **Two-Tone Editorial Title:**
  - `PROVEN LEGAL STRATEGY` (White/Gold)
  - `BACKED BY INSTITUTIONAL & FIRM EXPERIENCE` (Muted `#5E5E5E` indented)
- **Layout:** Structured architectural timeline / 2-column detailed cards with subtle spotlight hover effect (React Bits `SpotlightCard`):
  1. **Badan Pusat Statistik (BPS) Provinsi DKI Jakarta**
     - **Role:** HR and Legal Analyst *(National Internship)*
     - **Period:** `Nov 2025 – May 2026`
     - **Location:** DKI Jakarta, Indonesia
     - **Key Responsibilities (Bullet points with gold diamond/arrow markers):**
       - Reviewed and evaluated Standard Operating Procedures (SOPs) for personnel administration to ensure procedural clarity and regulatory alignment.
       - Conducted legal reviews of institutional legal and personnel documents to verify regulatory compliance and policy conformity.
       - Performed human resources and legal analyses across internal operations to support data-driven administrative and compliance decisions.
       - Compiled and organized a structured inventory of official legal documents to streamline record tracking and retrieval.
  2. **MRWP Law Firm**
     - **Role:** Legal Intern
     - **Period:** `Mar 2024 – Apr 2024`
     - **Key Responsibilities:**
       - Conducted legal research and assisted in preparing key litigation documents, including powers of attorney and case files.
       - Participated in legal case analysis to identify potential legal risks and formulate structured problem-solving recommendations.
       - Supported lawyers in preparing, organizing, and verifying supporting documents for court hearings and administrative submissions.

### 2.4 Education Section (`#education`)
- **Section Eyebrow:** `( / ACADEMIC BACKGROUND / )`
- **Two-Tone Editorial Title:**
  - `ACADEMIC FOUNDATION`
  - `IN JURISPRUDENCE & LAW`
- **Layout:** Clean horizontal architectural showcase card with thin gold left-border accent and big typographic GPA badge:
  - **Institution:** University of Swadaya Gunung Jati
  - **Degree:** Bachelor of Law (`S.H.`)
  - **Period:** `2021 – 2025`
  - **GPA Highlight:** `3.40 / 4.00` (Displayed as a large editorial metric counter)

### 2.5 Organization Experience Section (`#organization`)
- **Section Eyebrow:** `( / LEADERSHIP & COMMUNITY / )`
- **Two-Tone Editorial Title:**
  - `ORGANIZATIONAL`
  - `STEWARDSHIP & OPERATIONS`
- **Layout:** Asymmetric 2-column split (Left: Role metadata & period; Right: Detailed operational impact):
  - **Organization:** Religious Organization
  - **Role:** Documentation Staff
  - **Period:** `2021 – Present`
  - **Highlights:**
    - Managed end-to-end visual documentation (photography and videography) for annual organizational events and programs.
    - Assisted with administrative preparation, cross-team coordination, and logistical support to ensure smooth event execution.
    - Maintained well-structured digital archives for organizational activities to support accurate record-keeping and reporting.

### 2.6 Projects and Achievements Section (`#projects`)
- **Section Eyebrow:** `( / RESEARCH & PUBLICATIONS / )`
- **Two-Tone Editorial Title:**
  - `PUBLISHED LEGAL`
  - `RESEARCH & SCHOLASTIC WORK`
- **Layout:** Featured Editorial Publication Card (inspired by the "Legal Insights" / "Client Commitment" dark framed showcase in the reference):
  - **Category Badge:** `INTERNATIONAL JOURNAL PUBLICATION • 2025`
  - **Title:** *"The Implementation of Restorative Justice in Overcoming Prison Overcapacity is Reviewed from the Criminal Procedure Law (Cirebon Class 1 Prison Study)"*
  - **Focus Tags:** `Criminal Procedure Law` • `Restorative Justice` • `Empirical Legal Study`
  - **Interactive Detail:** Subtle hover elevation, clean citation copy button (`Copy Citation` with Emil Kowalski toast/feedback micro-animation), and visual abstract preview modal/drawer.

### 2.7 Skills & Competencies Section (`#skills`)
- **Section Eyebrow:** `( / CORE COMPETENCIES / )`
- **Two-Tone Editorial Title:**
  - `FOCUSED LEGAL`
  - `EXPERTISE & CAPABILITIES`
- **Layout:** 4-Column Architectural Grid (`01 /`, `02 /`, `03 /`, `04 /`) directly inspired by the 4-column "Focused Legal Representation" grid in the reference image:
  - **Column `01 /` — Hard Skills (Legal & HR):**
    - Legal Review, Legal Drafting, Regulatory Compliance, SOP Evaluation, Legal Research, Administrative Management, Document Archiving.
  - **Column `02 /` — Soft Skills:**
    - Analytical Thinking, Attention to Detail, Communication, Teamwork, Time Management, Adaptability, Discipline, Consistency.
  - **Column `03 /` — Tools & Software:**
    - Microsoft Office Suite (Word, Excel, PowerPoint).
  - **Column `04 /` — Languages:**
    - Indonesian *(Native)*
    - English *(Intermediate)*

### 2.8 Contact Section (`#contact`)
- **Section Eyebrow:** `( / INITIATE CONVERSATION / )`
- **Visual Style:** Inspired by the reference's dramatic centered banner section (*"SPEAK WITH A TRUSTED LEGAL PROFESSIONAL..."*):
  - **Headline:** `AVAILABLE FOR CORPORATE LEGAL, COMPLIANCE & HR OPERATIONS ROLES`
  - **Direct Contact Cards / Interactive Links (with one-click copy-to-clipboard & tactile feedback):**
    - **Location:** Bekasi, West Java, Indonesia
    - **Email:** `ipurwanto478@gmail.com` (Click to mailto + Copy button)
    - **Phone / WhatsApp:** `+62 813-1647-6131` (Click to call/WA + Copy button)
    - **LinkedIn:** `LinkedIn Profile` (External link with `↗` icon)
  - **Optional Quick Message Form:** Clean minimal dark form (Name, Email, Subject, Message) with instant validation and animated submit state.

### 2.9 Footer (Monumental Architectural Footer)
- **Design Reference:** Directly replicate the monumental bottom footer from the reference image:
  - **Top Row:** Brand mark `ILHAM PURWANTO, S.H.`, concise tagline (*"Bringing analytical rigor to corporate legal, regulatory compliance, and HR operations."*), quick navigation columns (`SECTIONS`, `EXPERTISE`, `CONNECT`), and `BACK TO TOP ↑` button.
  - **Monumental Typography Row:** Full-width oversized display typography spanning edge-to-edge:
    `© 2026 ILHAM PURWANTO` (in massive contrast `#3A3A3A` and `#F4F4F0`).
  - **Bottom Accent Bar:** Thin solid gold bar (`bg-[#D49B4B]`) at the very bottom edge with copyright notice: `© 2026 ILHAM PURWANTO, S.H. ALL RIGHTS RESERVED.`

---

## 3. ANIMATION & MOTION SPECIFICATION (REACT BITS + EMIL KOWALSKI)

1. **React Bits Components to Implement:**
   - **Hero Kinetic Marquee:** Use React Bits `ScrollVelocity` or `Marquee` for the dual-layer running text in the Hero section (Roles & Specializations) so it moves smoothly and responds subtly to scroll velocity.
   - **Card Hover Illumination:** Use React Bits `SpotlightCard` for Experience, Publication, and Skills columns with a subtle warm gold radial spotlight (`rgba(212, 155, 75, 0.12)`).
   - **Split Text / Blur Reveal:** Use React Bits `BlurText` or `SplitText` for the hero headline and section headers on viewport entry.
2. **Emil Kowalski Motion Principles to Enforce:**
   - **Tactile Button Feedback:** All buttons (`Download CV`, `Contact Me`, `Copy Email`) must scale down slightly on active press (`active:scale-[0.97]`) with fast spring recovery (`transition-transform duration-150 ease-out`).
   - **Staggered List Reveals:** Experience bullet points and Skill tags should stagger in quickly (`staggerChildren: 0.04`, `duration: 0.4`, `ease: [0.22, 1, 0.36, 1]`).
   - **Copy-to-Clipboard Micro-interaction:** When clicking email or phone copy, smoothly morph the icon from `Copy` to `Check` with a clean pill notification (`Copied to clipboard`).
   - **Zero Layout Shift:** All scroll animations must only animate `transform` and `opacity` (GPU-composited properties).

---

## 4. TECHNICAL DELIVERABLES & FILE STRUCTURE

Generate a clean, modular Vite + React + Tailwind CSS project structure:
```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx              # Includes Photo, React Bits Running Text, Summary & CTAs
│   ├── Experience.jsx        # BPS DKI Jakarta & MRWP Law Firm
│   ├── Education.jsx         # Univ. Swadaya Gunung Jati (GPA 3.40)
│   ├── Organization.jsx      # Religious Organization Documentation Staff
│   ├── Publication.jsx       # International Journal Publication
│   ├── Skills.jsx            # 4-Column Architectural Grid (01 - 04)
│   ├── Contact.jsx           # Direct Contacts + Copy Actions + Minimal Form
│   ├── Footer.jsx            # Monumental Footer + Gold Bottom Bar
│   └── ui/                   # React Bits primitives & Emil Kowalski motion wrappers
├── data/
│   └── portfolioData.js      # Centralized structured data from Ilham's CV
├── App.jsx
└── index.css                 # Custom fonts, scrollbar, CSS variables, Tailwind setup
```

### Verification Checklist Before Completing Build:
- [ ] All sections requested (`Navbar`, `Hero`, `Education`, `Experience`, `Organization Experience`, `Projects and Achievements`, `Skills`, `Contact`, `Footer`) are present and navigable.
- [ ] Hero contains portrait framing, multi-row kinetic running text of roles & specializations, full CV summary paragraph, `Download CV` button, and `Contact` button.
- [ ] Visual palette (`#0A0A0A` black, `#D49B4B` warm gold, `#F4F4F0` & `#5E5E5E` two-tone headings, `1px` architectural borders) matches the reference image.
- [ ] React Bits components and Emil Kowalski's crisp easing/spring physics are properly implemented without lag or layout shifts.