================================================================
 IRONCORE — Premium Rod & Cement Company Portfolio Website
================================================================

A complete, modern, and premium portfolio website for a Rod & Cement
company. Built with semantic HTML5, CSS3, and vanilla JavaScript —
no frameworks, no build tools, just open and run.

----------------------------------------------------------------
 PROJECT STRUCTURE
----------------------------------------------------------------

rod-cement-portfolio/
│
├── index.html          (Home page markup)
├── home.css            (Home page styles)
├── home.js             (Home page interactivity)
│
├── about.html          (About Us page markup)
├── about.css           (About Us page styles)
├── about.js            (About Us page interactivity)
│
├── contact.html        (Contact page markup)
├── contact.css         (Contact page styles)
├── contact.js          (Contact page interactivity + form validation)
│
├── assets/
│   ├── images/         (placeholder folder — images are loaded from Unsplash CDN)
│   └── icons/          (placeholder folder — icons are loaded from Font Awesome CDN)
│
└── README.txt          (this file)

Each page has its own dedicated CSS and JavaScript files exactly
as specified. No frameworks. No build step. Drop the folder into
any web server or hosting environment and it works.

----------------------------------------------------------------
 HOW TO RUN
----------------------------------------------------------------

Option 1 — Open directly:
  1. Extract the ZIP file.
  2. Double-click `index.html` to open it in your browser.
  3. Navigate between pages using the header links.

Option 2 — Local web server (recommended for best results):
  1. Extract the ZIP file into a folder.
  2. From inside the folder, run one of these commands:

     Python 3:    python3 -m http.server 8000
     Node.js:     npx serve .
     PHP:         php -S localhost:8000

  3. Open http://localhost:8000 in your browser.

----------------------------------------------------------------
 PAGES
----------------------------------------------------------------

1. HOME (index.html)
   - Sticky header with logo, navigation, and "Get a Quote" CTA
   - Cinematic hero with animated industrial background
   - Company introduction with badge (10+ Years of Excellence)
   - "Why Choose Us" — 4 feature cards (Quality, Strength, Trust, Service)
   - Animated statistics counters (10+, 250+, 150+, 100%)
   - Quality / Safety / Reliability / Customer Satisfaction block
   - Strong CTA section
   - Full footer with logo, quick links, contact info, socials

2. ABOUT US (about.html)
   - Page hero with breadcrumb
   - Our Story — image + text + founder commitment block
   - Mission & Vision — two premium cards (one in accent red)
   - Our Values — 4 value cards (Quality, Integrity, Innovation, Satisfaction)
   - Why We Are Different — feature list + 4 animated stat counters
   - Partnership CTA
   - Same footer as the Home page

3. CONTACT (contact.html)
   - Page hero with breadcrumb
   - 4 contact info cards (Address, Phone, Email, Hours)
   - Full contact form with JavaScript validation:
       * Full Name  (required, min 2 chars)
       * Email      (required, valid email format)
       * Phone      (optional, valid format if provided)
       * Subject    (required, min 3 chars)
       * Message    (required, min 10 chars)
   - Success state with confirmation message
   - Map placeholder section (no Google Maps API key required)
     with custom animated location pin and address card
   - Final CTA with Call / Email buttons
   - Same footer as the Home page

----------------------------------------------------------------
 DESIGN SYSTEM
----------------------------------------------------------------

Color palette
  Black / Charcoal    #0a0a0a / #141414
  Dark gray           #1c1c1c / #2a2a2a
  Steel gray          #5a5a5a / #888
  Light gray          #c8c8c8 / #e5e5e5
  Off-white           #f7f7f7
  White               #ffffff
  Industrial Red      #d4202f   (accent)
  Dark Red            #a81823
  Light Red           #ff3a4a

Typography
  Display:  Oswald     (industrial uppercase headings)
  Body:     Inter      (clean modern body copy)

External resources (loaded from CDN — internet required)
  - Google Fonts:    Oswald, Inter
  - Font Awesome:    v6.5 icons
  - Unsplash:        High-quality industrial/construction photography

----------------------------------------------------------------
 RESPONSIVE BREAKPOINTS
----------------------------------------------------------------

The website is fully responsive and tested at:

  1920px, 1440px, 1366px, 1024px   — desktop
  768px                             — tablet portrait
  480px, 375px                      — mobile

Features
  - Sticky header that becomes opaque + shadowed on scroll
  - Hamburger menu with full-screen drawer on mobile
  - All grids collapse to single-column on small screens
  - Touch-friendly button sizes (minimum 44px)
  - Typography scales fluidly with `clamp()`
  - No horizontal overflow at any size
  - Form inputs resize and stack correctly on mobile

----------------------------------------------------------------
 INTERACTIVE FEATURES
----------------------------------------------------------------

- Smooth scrolling for all anchor links
- Animated number counters (Home stats + About diff-stats)
  triggered when they enter the viewport
- Scroll-triggered fade-in animations on every section
- Sticky header with scroll state
- Mobile hamburger menu with body-scroll lock
- "Back to top" button (appears after 600px scroll)
- Contact form with full client-side validation:
    * Required field checks
    * Email format validation
    * Phone format validation
    * Min-length validation on name / subject / message
    * Live error clearing as the user types
    * Success state with confirmation message
- Dynamic year in footer (auto-updates)
- Animated background hero (subtle Ken Burns zoom)
- Hover effects on every card / button / link

----------------------------------------------------------------
 ACCESSIBILITY
----------------------------------------------------------------

- Semantic HTML5 elements (header, nav, section, article, footer)
- ARIA labels on icon-only buttons (hamburger, social, back-to-top)
- Visible focus states on all interactive elements
- `aria-live` on the form success message
- Sufficient color contrast across text and backgrounds
- Keyboard-navigable (Esc closes mobile menu)

----------------------------------------------------------------
 NO PRODUCTS POLICY
----------------------------------------------------------------

This is a pure company portfolio website. There are intentionally
no Products pages, no Products menu items, no product cards, no
product categories, and no product showcase sections. Only:

  - Home
  - About Us
  - Contact

----------------------------------------------------------------
 BROWSER SUPPORT
----------------------------------------------------------------

Tested and working on the latest versions of:
  Chrome / Edge / Firefox / Safari / Opera

Uses modern features (CSS Grid, CSS Variables, IntersectionObserver)
with graceful fallbacks for older browsers.

----------------------------------------------------------------
 CUSTOMIZATION
----------------------------------------------------------------

To customize the company name, change the three HTML files:
  - "IRONCORE"           — your company name
  - "Rod & Cement Co."   — your company tagline / sub-name
  - Phone / Email / Address — in the top bar, contact cards, and footer

To change the accent color, edit each CSS file at the top:
  :root { --accent: #d4202f; --accent-dark: #a81823; --accent-light: #ff3a4a; }

To replace images, change the `background-image: url(...)` in
each section or the `src` on `<img>` tags with your own hosted
images. Recommended size: 1920×1080 for heroes, 1200×800 for
content images.

----------------------------------------------------------------
 CREDITS
----------------------------------------------------------------

Images:    Unsplash (https://unsplash.com)
Icons:     Font Awesome (https://fontawesome.com)
Fonts:     Google Fonts (https://fonts.google.com)

----------------------------------------------------------------
 LICENSE
----------------------------------------------------------------

This project is delivered as a custom portfolio website.
All third-party assets (images, icons, fonts) are used under
their respective open licenses.

================================================================
 Thank you for choosing IRONCORE.
================================================================
