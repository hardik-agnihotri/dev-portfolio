# dev-portfolio
Personal developer portfolio showcasing production WordPress &amp; WooCommerce websites across FinTech, enterprise careers, media, publishing, B2B catalogs, and travel, complete with architecture case studies and optimized WebP visuals.

# Hardik Agnihotri — Developer Portfolio

Personal portfolio website showcasing my production WordPress, WooCommerce, and full-stack web development work. Built intentionally without heavy frontend frameworks or CSS libraries to keep load times fast, markup clean, and maintenance straightforward.

🔗 **Live Portfolio:** [Add your deployed link here, e.g., Netlify / GitHub Pages]  
📄 **Resume:** Included directly in the repository (`Hardik_Agnihotri_Full_Stack_Resume.docx`)  
📧 **Contact:** hardik22oct@gmail.com

---

## Featured Client Case Studies

Each project in the portfolio includes an interactive breakdown of the **business model** and the **WordPress architecture** behind it, along with multi-device mockups and full-page previews:

1. **EZFin (`ezfin.com`) — FinTech & Practice Financing**
   - Built on a custom child theme with ACF flexible content sections and conditionally loaded vanilla JS payment/APR comparison calculators.
2. **Liberty Mutual Careers (`jobs.libertymutualgroup.com`) — Enterprise Recruitment**
   - Structured career tracks, locations, and stories using Custom Post Types and taxonomies, paired with cached job-search filtering and accessible navigation.
3. **Open to Debate (`opentodebate.org`) — Media & Broadcast**
   - Relational Custom Post Types connecting 350+ debates and 900+ speakers via ACF relationships, with multi-platform podcast/video embeds and optimized topic archives.
4. **Master Wings Publishing (`masterwingspublishing.com`) — Publishing & WooCommerce**
   - Customized WooCommerce product hooks for ISBN/format details, AJAX genre filtering without full-page reloads, and linked Author profiles.
5. **TM Media (`tmmedia.in`) — 10,000+ SKU B2B Product Catalog**
   - Organized a large microbiology catalog using hierarchical taxonomies, indexed SKU lookups, and automated Technical Datasheet (TD), MSDS, and COA downloads.
6. **Shinrai Coating Systems (`shinraicoatingsystems.com`) — Industrial B2B**
   - Custom PHP templates and ACF repeaters presenting turnkey surface-finishing equipment lines, plant case studies, and validated RFQ inquiry forms.
7. **Tiwari Travel (`tiwaritravel.com`) — Travel & Custom Itineraries**
   - Tour Package Custom Post Types with destination/theme taxonomies, day-by-day ACF itineraries, and pre-filled trip inquiry forms.

---

## Key Technical & Performance Highlights

- **Zero-Framework Frontend:** Built with semantic HTML5, modular CSS3 (custom properties, responsive grid, glassmorphism UI), and vanilla ES6+ JavaScript.
- **Interactive UI Components:** Includes live domain filtering, accessible modal drawers (`Escape` key & focus restoration), keyboard-navigable 2-slide project carousels, and one-click email copying.
- **Asset Optimization:** All 14 device mockups and full-page screenshots were converted and compressed into responsive **WebP** assets, reducing total media weight by **~90%** (from ~48 MB to ~4.8 MB) while keeping UI typography crisp.

---

## Project Structure

```text
Dev portfolio/
├── index.html                                  # Semantic markup & sections
├── style.css                                   # Custom CSS variables, layout & responsive rules
├── script.js                                   # Case study data, filters, modal & carousel logic
├── Hardik_Agnihotri_Full_Stack_Resume.docx     # Downloadable resume
└── images/                                     # Compressed WebP mockups & full-page previews
