document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById("mobile-toggle");
  const navLinks = document.getElementById("nav-links");

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener("click", () => {
      const isExpanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!isExpanded));
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Project Category Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const shouldShow =
          selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("hidden", !shouldShow);
        if (shouldShow) {
          requestAnimationFrame(() => card.classList.add("visible"));
        }
      });
    });
  });

  // 4. Complete Project Dataset (Genuine Business Model + WordPress Architecture)
  const projectsData = {
    ezfin: {
      category: "WordPress • FinTech",
      title: "EZFin — Practice Financing",
      url: "https://ezfin.com/",
      overview:
        "EZFin helps dental, veterinary, legal, and specialty clinics offer in-house payment plans to patients instead of losing revenue to third-party financing fees. The website needs to clearly explain the repayment model to clinic owners and capture qualified practice leads.",
      highlights: [
        "Built with a custom child theme and ACF flexible content blocks so the team can assemble or edit landing pages for different clinic specialties without touching template code.",
        "Added interactive JavaScript payment and interest comparison calculators (12-, 24-, and 36-month options), loaded only on pages where the calculator is used.",
        "Structured the patient onboarding walkthrough and clinic inquiry forms with clean validation and CRM lead forwarding.",
        "Optimized images and CSS/JS loading so calculator interactions remain responsive on both desktop and mobile."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/ezf/ezfin.com-device-mockup.webp"),
          alt: "EZFin website displayed across desktop, laptop, tablet, and mobile devices",
          desc: "Responsive multi-screen presentation of EZFin's in-house practice financing platform."
        },
        {
          label: "Full Landing Page (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/ezf/EZFin _ In-house financing your practice owns.webp"),
          alt: "EZFin full homepage showing payment calculators, industry breakdowns, and FAQs",
          desc: "Complete landing page flow featuring payment breakdowns, practice verticals, and compliance FAQs (scroll inside frame)."
        }
      ]
    },
    lmg: {
      category: "WordPress • Enterprise Careers",
      title: "Liberty Mutual Careers",
      url: "https://jobs.libertymutualgroup.com/",
      overview:
        "The recruitment portal for Liberty Mutual Insurance connects experienced candidates, graduates, and students with open roles across Digital & Tech, Claims, Customer Service, and corporate departments.",
      highlights: [
        "Organized career tracks, office locations, and employee stories as separate Custom Post Types and taxonomies so HR editors can manage content cleanly.",
        "Built keyword and location job-search interfaces connected to job-feed endpoints, using WordPress transients to cache repeated queries and keep searches fast.",
        "Implemented tabbed career-area sections with accessible keyboard navigation and consistent responsive layouts across screen sizes.",
        "Followed strict staging-first testing and safe output escaping across custom templates."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/lmg/jobs.libertymutualgroup.com-device-mockup.webp"),
          alt: "Liberty Mutual Careers portal across desktop, laptop, tablet, and phone",
          desc: "Multi-device responsive view of the Liberty Mutual Careers discovery portal."
        },
        {
          label: "Full Careers Homepage (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/lmg/Homepage - Liberty Mutual Careers.webp"),
          alt: "Liberty Mutual Careers full homepage with job search, career areas, and culture sections",
          desc: "Full-page view highlighting job search inputs, interactive career tabs, and workplace culture (scroll inside frame)."
        }
      ]
    },
    otd: {
      category: "WordPress • Media & Editorial",
      title: "Open to Debate",
      url: "https://opentodebate.org/",
      overview:
        "Open to Debate is a nonprofit, nonpartisan media organization producing weekly debates across radio, podcasts, and video. Their site serves as both an archive of 350+ debates and 900+ speakers and a hub for listeners, subscribers, and donors.",
      highlights: [
        "Created linked Custom Post Types for Debates, Debaters, and Series using ACF relationship fields, so each speaker profile automatically lists every debate they participated in.",
        "Added structured custom fields for Apple Podcasts, Spotify, NPR, and YouTube embeds so editors can publish multi-format episodes from one dashboard.",
        "Tuned archive queries by topic and year with taxonomy indexing and page caching to handle traffic spikes when new episodes air.",
        "Integrated newsletter signup and donation flows cleanly within the reading experience."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/otd/opentodebate.org-device-mockup.webp"),
          alt: "Open to Debate website across desktop, laptop, tablet, and mobile screens",
          desc: "Responsive editorial layout delivering long-form debate content cleanly across screen sizes."
        },
        {
          label: "Full Editorial Homepage (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/otd/Home - Open to Debate.webp"),
          alt: "Open to Debate full homepage showing recent debates, platform stats, and newsletter signup",
          desc: "Full homepage showcasing featured debates, multi-platform streaming buttons, and donor support sections (scroll inside frame)."
        }
      ]
    },
    mw: {
      category: "WordPress & WooCommerce • Publishing",
      title: "Master Wings Publishing",
      url: "https://masterwingspublishing.com/",
      overview:
        "Master Wings Publishing is an independent book publisher specializing in military history, architecture, changemakers, and historical fiction. The site combines an editorial reading hub with direct-to-reader book sales.",
      highlights: [
        "Customized WooCommerce product templates and hooks to display ISBN details, book formats, author biographies, and external retailer links alongside direct cart checkout.",
        "Built AJAX genre filtering across Architecture, Changemakers, Fiction, and Military History so readers can browse titles without full-page reloads.",
        "Linked WooCommerce book products to Author post types and book club resources via ACF relationship fields.",
        "Dequeued unnecessary WooCommerce scripts on non-store pages and compressed book cover assets for faster browsing."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/mw/masterwingspublishing.com-device-mockup.webp"),
          alt: "Master Wings Publishing website across desktop, laptop, tablet, and mobile",
          desc: "Cross-device presentation of Master Wings Publishing's editorial storefront."
        },
        {
          label: "Full Publisher Homepage (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/mw/Master Wings I Book Publisher I Military Architecture Changemaker.webp"),
          alt: "Master Wings Publishing full homepage featuring new releases, genre filters, and mission",
          desc: "Full homepage displaying new releases, genre filter tabs, featured biographies, and reader news (scroll inside frame)."
        }
      ]
    },
    tmm: {
      category: "WordPress • B2B Product Catalog",
      title: "TM Media — Culture Media Catalog",
      url: "https://www.tmmedia.in/",
      overview:
        "TM Media (the microbiology division of Titan Biotech Ltd.) supplies over 10,000 certified culture media and lab products across 100+ countries. Laboratories and distributors use the website to search SKUs by application and download compliance documents.",
      highlights: [
        "Structured a 10,000+ SKU product catalog using hierarchical custom taxonomies (Product Line, Lab Application, Industry) and indexed SKU meta fields for reliable search performance.",
        "Built custom metaboxes and download links connecting each product SKU to its Technical Datasheet (TD), Material Safety Data Sheet (MSDS), and Certificate of Analysis (COA).",
        "Configured multilingual routing and exhibition/event listings to support international distributors.",
        "Reduced database overhead on large category pages using cached term lookups and lazy-loaded catalog assets."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/tmm/tmmedia.in-device-mockup.webp"),
          alt: "TM Media website across desktop, laptop, tablet, and smartphone",
          desc: "Multi-device responsive view of TM Media's international microbiology catalog."
        },
        {
          label: "Full Catalog Homepage (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/tmm/Dehydrated Culture Media Manufacturers and Suppliers_ TMMedia.webp"),
          alt: "TM Media full homepage showing certifications, product categories, industries served, and events",
          desc: "Complete homepage presenting certifications, product categories, industries served, and global exhibitions (scroll inside frame)."
        }
      ]
    },
    shinrai: {
      category: "WordPress • Industrial B2B",
      title: "Shinrai Coating Systems",
      url: "https://shinraicoatingsystems.com/",
      overview:
        "Shinrai DYS Technologies designs and installs turnkey industrial surface-finishing lines—including powder coating plants, zinc flake systems, and industrial ovens—for automotive and manufacturing clients. The website turns complex engineering capabilities into clear B2B quote requests.",
      highlights: [
        "Built custom PHP templates and ACF repeater fields for 6 core equipment lines, technical specification tables, and their 5-stage project execution process.",
        "Structured commissioned plant case studies as a Custom Post Type so engineers can publish new installations with consistent metrics.",
        "Added custom technical inquiry and Request-for-Quote (RFQ) forms with server-side validation and direct routing to the engineering sales team.",
        "Optimized page speed, clean URLs, and on-page SEO structure for industrial search queries."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/shinrai/shinraicoatingsystems.com-device-mockup.webp"),
          alt: "Shinrai Coating Systems across desktop, laptop, tablet, and mobile devices",
          desc: "Responsive multi-screen display of Shinrai DYS Technologies' industrial engineering portal."
        },
        {
          label: "Full Engineering Homepage (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/shinrai/Shinrai DYS.webp"),
          alt: "Shinrai DYS full homepage showing surface finishing systems, 5D framework, and case studies",
          desc: "Full homepage featuring system capabilities, 5D execution steps, and commissioned plant case studies (scroll inside frame)."
        }
      ]
    },
    tiwari: {
      category: "WordPress • Travel & Custom Itineraries",
      title: "Tiwari Travel",
      url: "https://tiwaritravel.com/",
      overview:
        "Tiwari Travel curates private and custom tours across India and Sri Lanka—covering wellness retreats, wildlife safaris, Buddhist pilgrimages, and Himalayan trips. The website helps travelers explore themed itineraries and request tailored trip and flight quotes.",
      highlights: [
        "Created a Tour Packages Custom Post Type organized by Destination (India, Sri Lanka) and Travel Theme taxonomies for simple filtering.",
        "Used ACF repeater fields to build structured day-by-day itineraries, inclusions, and highlights that stay cleanly formatted on mobile devices.",
        "Connected tour detail pages to inquiry forms that automatically pre-fill the selected tour name to make booking requests easier.",
        "Optimized destination photography in WebP format and configured caching for fast loading for international visitors."
      ],
      slides: [
        {
          label: "Multi-Device Mockup",
          type: "mockup",
          src: encodeURI("images/tt/tiwaritravel.com-device-mockup.webp"),
          alt: "Tiwari Travel website displayed across desktop, laptop, tablet, and mobile",
          desc: "Multi-device showcase of Tiwari Travel's custom India & Sri Lanka tour platform."
        },
        {
          label: "Full Travel Homepage (Scrollable)",
          type: "fullpage",
          src: encodeURI("images/tt/Affordable Tours to Sri Lanka & India _ Tiwari Travel.webp"),
          alt: "Tiwari Travel full homepage showing tour themes, flight quotes, and travel guides",
          desc: "Full homepage highlighting themed tour categories, custom travel planning, and destination blogs (scroll inside frame)."
        }
      ]
    }
  };

  // 5. Case Study Modal Controller
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalOverview = document.getElementById("modal-overview");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalRepoLink = document.getElementById("modal-repo-link");
  let lastFocusedTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const data = projectsData[projectId];
    if (!data || !modal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;
    modalRepoLink.href = data.url;
    modalRepoLink.textContent = "Visit Live Website ↗";

    modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal, btn));
  });

  modalClose?.addEventListener("click", closeProjectModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeProjectModal();
    }
  });

  // 6. One-Click Email Copy with Feedback
  const copyBtn = document.getElementById("copy-email-btn");
  const copyText = document.getElementById("copy-email-text");

  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyText.textContent = "Copied to Clipboard!";
        setTimeout(() => {
          copyText.textContent = "Copy Email Address";
        }, 2200);
      } catch {
        copyText.textContent = email;
      }
    });
  }

  // 7. 2-Slide Per Project Carousel Controller
  const carouselTrack = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const counterEl = document.getElementById("carousel-counter");
  const slideTitleEl = document.getElementById("carousel-slide-title");
  const slideDescEl = document.getElementById("carousel-slide-desc");
  const dotsEl = document.getElementById("carousel-dots");
  const thumbsEl = document.getElementById("carousel-thumbnails");
  const galleryTabBtns = document.querySelectorAll(".carousel-proj-btn");

  let activeProjectKey = "ezfin";
  let activeSlideIndex = 0;

  function padNum(n) {
    return String(n + 1).padStart(2, "0");
  }

  function updateCarousel() {
    const slides = projectsData[activeProjectKey]?.slides || [];
    if (!slides.length || !carouselTrack) return;

    activeSlideIndex = ((activeSlideIndex % slides.length) + slides.length) % slides.length;
    carouselTrack.style.transform = `translate3d(-${activeSlideIndex * 100}%, 0, 0)`;

    const current = slides[activeSlideIndex];
    if (counterEl) {
      counterEl.textContent = `${padNum(activeSlideIndex)} / ${padNum(slides.length)}`;
    }
    if (slideTitleEl) slideTitleEl.textContent = current.label;
    if (slideDescEl) slideDescEl.textContent = current.desc;

    dotsEl?.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === activeSlideIndex);
      dot.setAttribute("aria-selected", String(idx === activeSlideIndex));
    });

    thumbsEl?.querySelectorAll(".thumb-btn").forEach((thumb, idx) => {
      thumb.classList.toggle("active", idx === activeSlideIndex);
    });
  }

  function renderGallery(projectKey) {
    const project = projectsData[projectKey];
    if (!project || !carouselTrack) return;

    activeProjectKey = projectKey;
    activeSlideIndex = 0;

    carouselTrack.innerHTML = project.slides
      .map((slide) => {
        const frameClass = slide.type === "mockup" ? "slide-frame is-mockup" : "slide-frame";
        const mediaContent = slide.src
          ? `<img src="${slide.src}" alt="${slide.alt}" loading="lazy" />`
          : `<div class="slide-fallback"><h4>${slide.label}</h4><p>${slide.desc}</p></div>`;

        return `
          <div class="carousel-slide">
            <div class="${frameClass}">${mediaContent}</div>
          </div>
        `;
      })
      .join("");

    carouselTrack.querySelectorAll("img").forEach((img, idx) => {
      img.addEventListener("error", () => {
        const slide = project.slides[idx];
        const parent = img.parentElement;
        if (parent && slide) {
          parent.innerHTML = `<div class="slide-fallback"><h4>${slide.label}</h4><p>${slide.desc}</p></div>`;
        }
      });
    });

    if (dotsEl) {
      dotsEl.innerHTML = project.slides
        .map(
          (_, idx) =>
            `<button class="carousel-dot ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" aria-label="Slide ${idx + 1}" data-slide="${idx}"></button>`
        )
        .join("");

      dotsEl.querySelectorAll(".carousel-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          activeSlideIndex = Number(dot.dataset.slide);
          updateCarousel();
        });
      });
    }

    if (thumbsEl) {
      thumbsEl.innerHTML = project.slides
        .map(
          (slide, idx) => `
          <button class="thumb-btn ${idx === 0 ? "active" : ""}" data-slide="${idx}">
            <span class="thumb-index">IMAGE ${padNum(idx)}</span>
            <span class="thumb-label">${slide.label}</span>
          </button>
        `
        )
        .join("");

      thumbsEl.querySelectorAll(".thumb-btn").forEach((thumb) => {
        thumb.addEventListener("click", () => {
          activeSlideIndex = Number(thumb.dataset.slide);
          updateCarousel();
        });
      });
    }

    updateCarousel();
  }

  prevBtn?.addEventListener("click", () => {
    activeSlideIndex -= 1;
    updateCarousel();
  });

  nextBtn?.addEventListener("click", () => {
    activeSlideIndex += 1;
    updateCarousel();
  });

  function selectGalleryProject(key) {
    galleryTabBtns.forEach((b) => {
      const isMatch = b.dataset.gallery === key;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-selected", String(isMatch));
    });
    renderGallery(key);
  }

  galleryTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => selectGalleryProject(btn.dataset.gallery));
  });

  document.querySelectorAll("[data-jump-gallery]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.jumpGallery;
      selectGalleryProject(key);
      document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  document.addEventListener("keydown", (e) => {
    if (modal?.classList.contains("open")) return;
    const gallerySection = document.getElementById("gallery");
    if (!gallerySection) return;
    const rect = gallerySection.getBoundingClientRect();
    const isInView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!isInView) return;

    if (e.key === "ArrowLeft") {
      activeSlideIndex -= 1;
      updateCarousel();
    } else if (e.key === "ArrowRight") {
      activeSlideIndex += 1;
      updateCarousel();
    }
  });

  renderGallery(activeProjectKey);

  // 8. IntersectionObserver Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
});
