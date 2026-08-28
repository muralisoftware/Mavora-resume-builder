# Mavora Resume 📄✨

A modern, frontend-only resume & CV studio built with **React**, **Vite**, and **Tailwind CSS**. 

Developed by **[Murali Palanisamy](https://muralisoftware.vercel.app/)**, Mavora Resume provides a complete client-side experience — no backend, zero data collection, and 100% privacy with instant live preview, custom styling, profile avatar upload, and pixel-perfect A4 print-to-PDF.

---

## 🚀 Key Features

### 🎨 10 Typographic Resume Templates
Distinct layouts, typography, and color identities:
1. **Mavora Signature** — Deep navy (`#0A192F`) & warm gold (`#C59340`), brand insignia, and styled competency badges.
2. **Executive Elite** — Slate corporate header banner with executive credentials & initiative sections.
3. **Minimalist Clean** — Swiss-inspired clean whitespace, lightweight sans typography, and subtle section dividers.
4. **Nordic Split** — Teal split header with a dual-column layout and rounded pill skill badges.
5. **Creative Studio** — Modern violet cards, timeline indicators, and creative portfolio styling.
6. **Editorial** — Playfair Display + Source Serif with a centered masthead and traditional editorial formatting.
7. **Swiss Grid** — Structured two-column grid with dedicated sidebar for contact, education, certifications, and skills.
8. **Technical** — Terminal-inspired monospace headers, CLI prompts, and code comment blocks (`// projects`).
9. **Classic** — Timeless Georgia serif layout with horizontal section rules.
10. **Professional ATS** — Single-column parser-optimized layout designed for ATS applicant tracking systems.

---

### ⚙️ Customization & Controls
- **Font Style Selector**: Choose between *Theme Default*, *Inter*, *Space Grotesk*, *Outfit Modern*, *Plus Jakarta Sans*, *Playfair Serif*, *Lora Elegant*, and *JetBrains Mono*.
- **Font Size / Content Density**: Toggle between **Small**, **Med**, and **Large** font sizes to fit 1-page or multi-page resumes cleanly.
- **Header Alignment**: 3-way alignment toggle (**Left**, **Center**, **Right**).
- **Profile Photo / Avatar**: Upload and preview your personal photo with 1-click remove.

---

### 📑 Comprehensive Resume Sections
- **Personal Details**: Full name, professional role, email, phone, location, and website links.
- **Executive / Professional Summary**: Live word-counter with clean typography.
- **Work Experience**: Role, company, duration, and bulleted/formatted accomplishments.
- **Education**: Institution, degree, and study duration.
- **Key Projects**: Project title, live demo/repository URL, and impact description.
- **Certifications**: Certification title, issuing authority, and year of completion.
- **Skills & Competencies**: Comma-separated skills formatted into interactive badges.
- **Languages & Honors**: Dedicated sections for multilingual proficiencies and career awards.

---

### 🖨️ Pixel-Perfect Print to PDF
- Calibrated with `@page { size: A4 portrait; margin: 0; }` for accurate single-page and multi-page rendering without cutoffs or blank pages.
- Native `-webkit-print-color-adjust: exact` ensures background gradients, badges, and divider lines are preserved in generated PDFs.

---

### 📱 Responsive & Privacy First
- **Mobile Responsive**: Includes `.preview-scaler` to scale A4 pages down smoothly on mobile and tablet viewports.
- **100% Client-Side Privacy**: No login, no telemetry, and no servers. All data lives solely in your browser state.
- **JSON Import & Export**: Back up and restore your full resume data with a single click.

---

## 📁 Project Structure

```
resume-builder/
├── index.html               # HTML entry, title & favicon configuration
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite build configuration
├── tailwind.config.js       # Tailwind CSS setup
├── postcss.config.js        # PostCSS configuration
├── public/
│   └── logo.png             # Mavora brand logo
└── src/
    ├── main.jsx             # React DOM root entry
    ├── App.jsx               # Application state, theme manager & print setup
    ├── index.css             # Google Fonts, Tailwind, A4 sizing & print styles
    ├── data/
    │   ├── themes.js         # 10 theme definitions (fonts, palettes & layout rules)
    │   └── defaultData.js    # Default identity (Murali Palanisamy) & empty schemas
    ├── utils/
    │   └── score.js          # Weighted resume completeness calculation (0-100%)
    └── components/
        ├── Header.jsx        # Sticky navigation, logo, score bar, & print triggers
        ├── Footer.jsx        # Branding, template list, privacy notices, & credits
        ├── HomePage.jsx      # Landing page, theme showcase cards, & CTA
        ├── BuilderPage.jsx   # Interactive resume builder form & live preview
        ├── Field.jsx         # Reusable text and textarea input component
        └── previews/
            ├── Preview.jsx             # Dynamic template router & font engine
            ├── MavoraPreview.jsx       # Signature Navy & Gold theme
            ├── ExecutivePreview.jsx    # Executive Elite slate banner theme
            ├── MinimalPreview.jsx      # Minimalist Clean layout
            ├── NordicPreview.jsx       # Nordic Split teal theme
            ├── CreativePreview.jsx     # Creative Studio violet card theme
            ├── EditorialPreview.jsx    # Editorial serif masthead layout
            ├── SwissPreview.jsx        # Swiss Grid sidebar layout
            ├── MonoPreview.jsx         # Technical terminal monospace layout
            ├── ClassicPreview.jsx      # Classic Georgia serif single column
            └── ProfessionalPreview.jsx # ATS-optimized single column layout
```

---

## 🛠️ Getting Started

### 1. Installation

```bash
git clone <repository-url>
cd resume-builder
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### 3. Build for Production

```bash
npm run build
npm run preview
```

The production output is generated in `dist/` and can be deployed directly to static hosting platforms such as **Vercel**, **Netlify**, or **GitHub Pages**.

---

## 👨‍💻 Author

**Murali Palanisamy**  
- **Website & Portfolio**: [https://muralisoftware.vercel.app/](https://muralisoftware.vercel.app/)
- **Specialization**: Full Stack Web, Mobile App Development, Cloud Architecture, and Software Engineering.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
