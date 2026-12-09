
# Emad Alsmadi - Portfolio Website

A professional, modern, and responsive portfolio website for Emad Alsmadi, a Full-Stack Software Engineer.

## 🚀 Features

- **Modern Dark Theme**: Sophisticated dark color scheme with subtle gradients
- **Fully Responsive**: Mobile-first design that works on all devices
- **Smooth Animations**: Scroll reveal effects, hover transitions, and micro-interactions
- **Project Filters**: Interactive category filtering for portfolio projects
- **Active Navigation**: Highlights current section based on scroll position
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **SEO Optimized**: Semantic HTML, meta tags, and structured data
- **Performance**: Lightweight vanilla JavaScript, no build process required
- **SEO Optimized**: Comprehensive meta tags, structured data, and technical SEO
- **Bilingual**: English and Arabic with full RTL support
- **Accessible**: WCAG compliant with keyboard navigation and screen reader support

## 📁 Project Structure

````
portfolio/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # Stylesheet with design system
├── js/
│   ├── main.js             # JavaScript for interactions
│   └── i18n/               # Internationalization
│       ├── en.js           # English translations
│       ├── ar.js           # Arabic translations
│       └── runtime.js      # i18n runtime
├── assets/
│   ├── images/             # Images and assets
│   ├── icons/              # Favicon and app icons
│   ├── cv/                 # CV PDF file
│   └── site.webmanifest    # Web app manifest
├── robots.txt              # Search engine crawler instructions
├── sitemap.xml             # XML sitemap
└── README.md               # This file

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern CSS with variables, Flexbox, Grid
- **Vanilla JavaScript (ES6+)**: No frameworks, no build tools

## 🎨 Design System

All tokens live at the top of `css/style.css` (colours are OKLCH):

- **Brand colour**: one accent, controlled by `--hue` (default `162`, emerald). Change that one number to re-theme the whole site.
- **Neutrals**: semantic tokens (`--surface-1/2/3`, `--text-strong/muted/subtle`, `--border-subtle/strong`) with separate dark and light values.
- **Typography**: Geist (headings), Inter (body), JetBrains Mono (code and labels), IBM Plex Sans Arabic (Arabic).
- **Scales**: 4px spacing, radius `6 / 10 / 16 / 24px`, layered shadows, motion `160 / 240 / 400ms`.
- **Icons**: one inline SVG sprite at the top of `index.html` (Lucide-style UI icons + Simple Icons brand logos), used via `<svg><use href="#i-…"/></svg>`. No emojis.
- **Project covers**: illustrated CSS mockups tinted per project with `--p-hue`. To use a real screenshot, replace the `.mock` block with `<img src="assets/images/projects/<slug>.webp" …>` (instructions are in a comment next to the first card).
- **Contact form**: opens the visitor's email app by default. Set `data-endpoint` on `#contact-form` (e.g. a Formspree URL) to POST instead.

## ✨ Interactive Features

### Navigation

- Sticky navigation bar with smooth scrolling
- Active section highlighting
- Mobile hamburger menu
- Back-to-top button

### Projects

- Category filters (All, Full-Stack, Frontend, E-commerce, Healthcare, AI)
- Hover animations and transitions
- Responsive grid layout
- Project cards with technology tags and links

### Animations

- Scroll reveal animations using IntersectionObserver
- Floating elements in hero section
- Smooth transitions throughout
- Respects `prefers-reduced-motion` setting

### Accessibility

- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus states for interactive elements
- Color contrast compliance

## 🌍 Internationalization (i18n)

The website supports both English and Arabic with full RTL/LTR support:

### Features
- ✅ **Language Toggle**: Switch between English and Arabic instantly
- ✅ **RTL Support**: Automatic layout direction for Arabic
- ✅ **Persistent Language**: Remembers user's language preference
- ✅ **136 Translation Keys**: Complete coverage of all content
- ✅ **Professional Translations**: Native-quality Arabic translations

### Files
```
js/i18n/
├── en.js        # English translations
├── ar.js        # Arabic translations
└── runtime.js   # i18n system
```

### Usage
Click the "EN" or "عربي" button in the navigation bar to switch languages. The preference is saved in localStorage.

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1023px
- **Mobile**: < 768px

## 🚀 Getting Started

### Local Development

1. **Download or clone the repository**

   ```bash
   git clone <repository-url>
   cd portfolio
````

2. **Open in browser**
   - Simply open `index.html` in your preferred browser
   - Or use a local server for better development experience:

     ```bash
     # Using Python
     python -m http.server 8000

     # Using Node.js (if installed)
     npx serve .
     ```

3. **Access the website**
   - Navigate to `http://localhost:8000` (if using local server)
   - Or double-click `index.html` to open directly

### No Build Process Required

This website uses vanilla HTML, CSS, and JavaScript. There is no build step, no npm install, and no compilation needed. Just open the files and it works!

## 🌐 Deployment

### Option 1: GitHub Pages

1. Push the repository to GitHub
2. Enable GitHub Pages in repository settings
3. Select the `main` branch as source
4. Your site will be available at `https://username.github.io/repository-name/`

### Option 2: Netlify

1. Drag and drop the `portfolio` folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository
3. Netlify will automatically deploy and provide a live URL

### Option 3: Vercel

1. Import your GitHub repository
2. Vercel will detect it's a static site
3. Deploy with zero configuration

### Option 4: Any Static Hosting

Upload the entire `portfolio` folder to any web hosting service that supports static files:

- AWS S3
- Firebase Hosting
- DigitalOcean Spaces
- Your own server

## 📝 Customization

### Updating Personal Information

Edit `index.html` to update:

- Name and title
- Professional summary
- Experience details
- Project information
- Contact information
- Social media links

### Changing Colors

Edit `css/style.css` and modify the CSS variables in `:root`:

```css
:root {
  --bg-primary: #0b1020; /* Main background */
  --accent-primary: #6366f1; /* Primary accent color */
  --accent-secondary: #06b6d4; /* Secondary accent color */
  /* ... other variables */
}
```

### Adding New Projects

1. Copy an existing project card in `index.html`
2. Update the project details (title, description, technologies, links)
3. Add appropriate `data-category` attribute for filtering
4. The project will automatically appear in the grid

### Adding Skills

Add new skill tags in the Skills section of `index.html`:

```html
<span class="skill-tag">New Technology</span>
```

## 🔧 Configuration Required

### CV File

Place your CV PDF file at:

```
assets/cv/Emad_Alsmadi_CV.pdf
```

If you don't have a CV file yet, create a placeholder or remove the download button from the hero section.

### Favicon

Add your favicon files to:

```
assets/icons/favicon.ico
assets/icons/apple-touch-icon.png
```

You can generate these from an image using online tools like [favicon.io](https://favicon.io/).

### Open Graph Image

For social media sharing, add an image at:

```
assets/images/og-image.jpg
```

Recommended size: 1200x630 pixels.

### Contact Form

The current contact section uses `mailto:` links. If you want to add a functional contact form:

1. **Option A: Formspree**
   - Sign up at [formspree.io](https://formspree.io)
   - Replace the mailto links with a form that submits to your Formspree endpoint

2. **Option B: EmailJS**
   - Sign up at [emailjs.com](https://www.emailjs.com)
   - Add EmailJS script to `index.html`
   - Implement form submission in `js/main.js`

3. **Option C: Backend API**
   - Set up a backend server (Node.js, Python, etc.)
   - Create an API endpoint to handle form submissions
   - Update the form to POST to your API

## 📊 Performance

- **No external dependencies**: Pure HTML, CSS, JavaScript
- **Optimized assets**: Minimal images, inline SVG icons
- **Lazy loading**: Images load as needed
- **Smooth animations**: 60fps using CSS transforms
- **Fast loading**: No build process, minimal HTTP requests

## ♿ Accessibility

The website follows WCAG 2.1 guidelines:

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Color contrast compliance
- Screen reader friendly
- Respects user motion preferences

## 🔍 SEO & Search Engine Optimization

### Meta Tags & Social Sharing

- ✅ Comprehensive meta tags (title, description, keywords, author, robots)
- ✅ Canonical URL for duplicate content prevention
- ✅ Open Graph tags for Facebook/LinkedIn sharing
- ✅ Twitter Card tags for Twitter sharing
- ✅ Hreflang tags for bilingual support (English/Arabic)
- ✅ Theme color and application metadata

### Structured Data (Schema.org)

- ✅ **Person Schema**: Complete professional profile with work experience, education, certifications
- ✅ **WebSite Schema**: Site-wide structured data with search action
- ✅ **ProfilePage Schema**: Profile page markup for search engines
- ✅ **BreadcrumbList Schema**: Navigation breadcrumb structure
- ✅ **ItemList Schema**: Projects and skills as structured lists
- ✅ **EducationalOrganization Schema**: University information
- ✅ **FAQPage Schema**: Common questions about the developer

### Technical SEO

- ✅ **robots.txt**: Comprehensive crawler directives for all major search engines
- ✅ **sitemap.xml**: XML sitemap with all pages and sections
- ✅ **site.webmanifest**: Web app manifest for PWA capabilities
- ✅ **Semantic HTML5**: Proper heading hierarchy (h1-h6), semantic elements
- ✅ **ARIA Labels**: Accessibility attributes for screen readers
- ✅ **Skip Links**: Skip to main content for keyboard navigation
- ✅ **Performance**: Preconnect, DNS-prefetch, preload for critical resources
- ✅ **Mobile-First**: Responsive design optimized for mobile indexing

### Files Created for SEO

```
portfolio/
├── robots.txt              # Search engine crawler instructions
├── sitemap.xml             # XML sitemap for search engines
├── assets/
│   └── site.webmanifest    # Web app manifest
└── index.html              # Enhanced with meta tags & structured data
```

### SEO Checklist

- [x] Unique title tag (50-60 characters)
- [x] Meta description (150-160 characters)
- [x] Canonical URL
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Structured data (JSON-LD)
- [x] Semantic HTML
- [x] Mobile responsive
- [x] Fast loading
- [x] SSL/HTTPS ready
- [x] XML sitemap
- [x] robots.txt
- [x] Image alt texts
- [x] Internal linking
- [x] External linking
- [x] Breadcrumb navigation
- [x] FAQ schema
- [x] Local business schema (if applicable)

### Search Engine Submission

After deployment, submit your site to:

1. **Google Search Console**: https://search.google.com/search-console
2. **Bing Webmaster Tools**: https://www.bing.com/webmasters
3. **Yandex Webmaster**: https://webmaster.yandex.com
4. **Baidu Webmaster**: https://ziyuan.baidu.com

### Monitoring & Analytics

Consider adding:

- Google Analytics 4
- Google Tag Manager
- Hotjar or similar for user behavior
- Search Console for search performance

### Recommended Image Sizes

- **OG Image**: 1200x630 pixels (for social sharing)
- **Favicon**: 16x16, 32x32, 180x180 pixels
- **Apple Touch Icon**: 180x180 pixels
- **Screenshots**: 1280x720 (desktop), 375x667 (mobile)

## 🐛 Browser Support

Tested and working on:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## 📄 License

This project is for personal use. Feel free to use it as a template for your own portfolio.

## 👤 Author

**Emad Alsmadi**

- GitHub: [@emad-alsmadi](https://github.com/emad-alsmadi)
- LinkedIn: [emad-alsmadi-843105334](https://linkedin.com/in/emad-alsmadi-843105334)
- Email: [amadsmadi45@gmail.com](mailto:amadsmadi45@gmail.com)

## 🙏 Acknowledgments

- Built with vanilla HTML, CSS, and JavaScript
- No frameworks or build tools
- Designed for performance and accessibility
- Inspired by modern portfolio trends

---

