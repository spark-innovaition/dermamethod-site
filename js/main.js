/* ==========================================================================
   DERMAMETHOD SKIN CLINIC — BESPOKE PEARL & CHAMPAGNE ENGINE (v10)
   Custom-built for Dr. Susan Mankaeva, MD & Violeta · Suite 760 Calgary
   ========================================================================== */

const SQUARE_BOOKING_URL =
  "https://book.squareup.com/appointments/zpwuo2y05ucfma/location/LCR4TSN1SSY5P/services";

/* 1. Hero Interactive "Skin Method & Fee Finder" (Zero Truncation, No Hair Pins!) */
const HERO_METHODS = {
  lift: {
    id: "harmonyca",
    clinician: "md",
    photo: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1800&q=88",
    title: "HArmonyCa™ Hybrid Biostimulator",
    price: "$750 / syringe",
    meta: "60 min · Immediate HA contour support + gradual CaHA collagen architecture.",
    provider: "Dr. Susan Mankaeva, MD"
  },
  hydration: {
    id: "skinvive",
    clinician: "md",
    photo: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1800&q=88",
    title: "SKINVIVE™ Microdroplet Hydration",
    price: "$350 / syringe",
    meta: "60 min · Deep intradermal cheek hydration built for Calgary's dry climate.",
    provider: "Dr. Susan Mankaeva, MD"
  },
  lines: {
    id: "neuromodulators",
    clinician: "md",
    photo: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1800&q=88",
    title: "Neuromodulator Consultation",
    price: "$9 / unit",
    meta: "45 min · One-on-one physician facial movement assessment for expression lines.",
    provider: "Dr. Susan Mankaeva, MD"
  },
  texture: {
    id: "microneedling",
    clinician: "esthetics",
    photo: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1800&q=88",
    title: "Dermaneedling + Customized Serum",
    price: "$300",
    meta: "80 min · Collagen induction for scarring & pores + complimentary skin analysis.",
    provider: "Violeta · 10% First-Visit Eligible"
  },
  pores: {
    id: "deep-extraction",
    clinician: "esthetics",
    photo: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1800&q=88",
    title: "Deep Extraction Facial + Enzyme Peel",
    price: "$190",
    meta: "60 min · Gentle enzyme softening & thorough pore clearing + free skin analysis.",
    provider: "Violeta · 10% First-Visit Eligible"
  },
  lesions: {
    id: "skin-tag-removal",
    clinician: "esthetics",
    photo: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1800&q=88",
    title: "Skin Tag & Imperfection Removal",
    price: "Quoted in consult",
    meta: "Visual assessment & precision removal of benign skin tags, milia & ruby points.",
    provider: "Violeta · Clinical Esthetician"
  }
};

/* 2. Curated 4-Tab Homepage Menu (100% Verified Working Clinical Photography) */
const HOME_MENU_TABS = {
  physician: {
    photo: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85",
    caption: "Dr. Susan Mankaeva, MD · Privately funded medical aesthetics",
    items: ["harmonyca", "skinvive", "dermal-fillers", "neuromodulators"]
  },
  corrective: {
    photo: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=85",
    caption: "Violeta · Eligible for 10% First-Visit Esthetics Welcome",
    items: ["microneedling", "scalp-microneedling", "stayve-peel", "skin-tag-removal"]
  },
  facials: {
    photo: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85",
    caption: "Every facial begins with a complimentary skin barrier analysis",
    items: ["anti-aging-deluxe", "deep-extraction", "european-lymphatic", "dermaplaning"]
  },
  finishing: {
    photo: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=85",
    caption: "Suite 760 · Open evenings until 9:00 PM Tue–Fri & Sun",
    items: ["acne-high-frequency", "microdermabrasion-led", "back-dermal", "brow-tinting"]
  }
};

/* 3. Complete 19 Verified Treatments (Aligned with Dr. Susan & Violeta's Bios) */
const TREATMENTS = [
  {
    id: "harmonyca",
    num: "01",
    name: "HArmonyCa™ by Juvéderm®",
    shortDesc: "Dual-action HA contour lift plus gradual CaHA collagen support.",
    category: "physician",
    provider: "Dr. Susan Mankaeva, MD",
    duration: "60 MIN",
    price: "$750",
    priceUnit: "$750 / syringe",
    slug: "treatments/harmonyca-calgary/",
    details:
      "Health Canada-authorized Class III hybrid injectable combining hyaluronic acid with calcium hydroxyapatite. Administered personally by Dr. Susan Mankaeva, MD following a comprehensive facial harmony evaluation. Privately funded service (non-AHCIP)."
  },
  {
    id: "skinvive",
    num: "02",
    name: "SKINVIVE™ Hydration",
    shortDesc: "Intradermal microdroplet hyaluronic acid for smooth, radiant cheeks.",
    category: "physician",
    provider: "Dr. Susan Mankaeva, MD",
    duration: "60 MIN",
    price: "$350",
    priceUnit: "$350 / syringe",
    slug: "treatments/skinvive-calgary/",
    details:
      "Skin rejuvenation and deep hydration booster designed for dry Alberta seasons—improves cheek smoothness and lasting glow without altering your natural contours. Privately funded medical service."
  },
  {
    id: "dermal-fillers",
    num: "03",
    name: "Hyaluronic Acid Fillers",
    shortDesc: "Subtle volume restoration tailored to your natural facial harmony.",
    category: "physician",
    provider: "Dr. Susan Mankaeva, MD",
    duration: "60 MIN",
    price: "$550–$700",
    priceUnit: "$550–$700 / syringe",
    slug: "treatments/dermal-fillers-calgary/",
    details:
      "Reversible Health Canada-licensed hyaluronic acid fillers (including Juvéderm®) focused on natural-looking proportion. Exact syringe selection ($550–$700) is confirmed during your physician consultation."
  },
  {
    id: "neuromodulators",
    num: "04",
    name: "Neuromodulator Consult",
    shortDesc: "Physician assessment and movement mapping for expression lines.",
    category: "physician",
    provider: "Dr. Susan Mankaeva, MD",
    duration: "45 MIN",
    price: "$9 / unit",
    priceUnit: "$9 / unit",
    slug: "treatments/neuromodulator-consultations-calgary/",
    details:
      "In accordance with Health Canada prescription rules, suitability and exact unit dosing are determined one-on-one with Dr. Susan Mankaeva, MD during clinical consultation. Privately funded (promotional discounts do not apply)."
  },
  {
    id: "skin-tag-removal",
    num: "05",
    name: "Skin Tag & Lesion Removal",
    shortDesc: "Precision cosmetic removal of benign skin tags, milia & ruby points.",
    category: "corrective",
    provider: "Violeta · Clinical Esthetician",
    duration: "CONSULT",
    price: "In consult",
    priceUnit: "Quoted in consult",
    slug: "treatments/skin-tag-removal-calgary/",
    details:
      "Begins with a visual assessment to confirm cosmetic suitability and provide transparent per-spot pricing prior to treatment."
  },
  {
    id: "microneedling",
    num: "06",
    name: "Dermaneedling + Custom Serum",
    shortDesc: "Collagen-induction microneedling paired with a tailored active serum.",
    category: "corrective",
    provider: "Violeta · Clinical Esthetician",
    duration: "80 MIN",
    price: "$300",
    priceUnit: "$300",
    slug: "treatments/microneedling-calgary/",
    details:
      "Refines acne scarring, enlarged pores, and fine texture using precision depth calibration, customized serum infusion, and a complimentary clinical skin analysis."
  },
  {
    id: "scalp-microneedling",
    num: "07",
    name: "Scalp Dermaneedling",
    shortDesc: "Stimulates scalp micro-circulation and restorative serum uptake.",
    category: "corrective",
    provider: "Violeta · Clinical Esthetician",
    duration: "60 MIN",
    price: "$350",
    priceUnit: "$350 / session",
    slug: "treatments/scalp-microneedling-calgary/",
    details:
      "Specialized non-surgical scalp revitalization protocol supporting hair density and follicular nutrient delivery."
  },
  {
    id: "stayve-peel",
    num: "08",
    name: "Stayve Seanergy Peel",
    shortDesc: "Marine bio-spicule resurfacing for face ($160) or back ($200).",
    category: "corrective",
    provider: "Violeta · Clinical Esthetician",
    duration: "70–90 MIN",
    price: "from $160",
    priceUnit: "Face $160 · Back $200",
    slug: "treatments/stayve-seanergy-peel-calgary/",
    details:
      "Natural bio-spicule resurfacing peel offered for Face ($160, 70 min) or Back ($200, 90 min) to brighten pigmentation and smooth post-blemish texture."
  },
  {
    id: "anti-aging-deluxe",
    num: "09",
    name: "Anti-Aging Deluxe + LED",
    shortDesc: "120-minute sculptural lifting massage, clinical actives & LED light.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "120 MIN",
    price: "$230",
    priceUnit: "$230",
    slug: "treatments/anti-aging-facial-calgary/",
    details:
      "Our flagship two-hour rejuvenation ritual combining multi-layer lifting massage, potent peptides, LED phototherapy, and a complimentary skin analysis."
  },
  {
    id: "deep-extraction",
    num: "10",
    name: "Deep Extraction + Enzyme Peel",
    shortDesc: "Enzymatic pore softening paired with methodical manual extractions.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "60 MIN",
    price: "$190",
    priceUnit: "$190",
    slug: "treatments/deep-extraction-facial-calgary/",
    details:
      "Clears stubborn blackheads, congested pores, and milia thoroughly and calmly. Includes complimentary clinical skin analysis."
  },
  {
    id: "acne-high-frequency",
    num: "11",
    name: "Acne Treatment + High Frequency",
    shortDesc: "Antibacterial oxygenation to calm active breakouts without stripping.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "60 MIN",
    price: "$160",
    priceUnit: "$160",
    slug: "treatments/acne-treatment-calgary/",
    details:
      "Clarifying clinical facial combining gentle pore decongestion, high-frequency therapy, and barrier-safe hydration."
  },
  {
    id: "european-lymphatic",
    num: "12",
    name: "European Facial + Lift Massage",
    shortDesc: "Classic European skin care elevated with lymphatic lift massage.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "90 MIN",
    price: "$170",
    priceUnit: "$170",
    slug: "treatments/european-facial-calgary/",
    details:
      "90 minutes of deep cleansing, tailored exfoliation, lymphatic drainage & sculptural lift massage, and customized mask care."
  },
  {
    id: "custom-relaxation",
    num: "13",
    name: "Custom Relaxation Facial",
    shortDesc: "Personalized barrier hydration calibrated to your skin on arrival.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "60 MIN",
    price: "$150",
    priceUnit: "$150",
    slug: "treatments/custom-relaxation-facial-calgary/",
    details:
      "Includes complimentary skin analysis, gentle exfoliation, custom treatment mask, and deep moisture replenishment."
  },
  {
    id: "dermaplaning",
    num: "14",
    name: "Dermaplaning + Collagen Mask",
    shortDesc: "Removes dull surface cells and peach fuzz with zero downtime.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "70 MIN",
    price: "$120",
    priceUnit: "$120",
    slug: "treatments/dermaplaning-calgary/",
    details:
      "Precision manual exfoliation finished with a cooling restorative collagen mask for ultra-smooth radiance."
  },
  {
    id: "microdermabrasion-led",
    num: "15",
    name: "Microdermabrasion + Mask & LED",
    shortDesc: "Diamond resurfacing paired with an anti-aging mask & LED therapy.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "90 MIN",
    price: "$120",
    priceUnit: "$120",
    slug: "treatments/microdermabrasion-calgary/",
    details:
      "90-minute resurfacing and phototherapy session targeting sun pigmentation, dullness, and uneven texture."
  },
  {
    id: "microderm-dermaplaning",
    num: "16",
    name: "Microdermabrasion + Dermaplaning",
    shortDesc: "Two-hour dual exfoliation protocol for maximum surface polish.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "120 MIN",
    price: "$150",
    priceUnit: "$150",
    slug: "treatments/microdermabrasion-dermaplaning-calgary/",
    details:
      "Combines mechanical resurfacing with precision dermaplaning, calming recovery mask, and deep barrier hydration."
  },
  {
    id: "back-dermal",
    num: "17",
    name: "Back Dermal Treatment",
    shortDesc: "Deep cleansing, exfoliation, extractions & mask care for the back.",
    category: "facials",
    provider: "Violeta · Clinical Esthetician",
    duration: "60 MIN",
    price: "$180",
    priceUnit: "$180",
    slug: "treatments/back-facial-calgary/",
    details:
      "Addresses back congestion, winter dryness, and uneven texture across hard-to-reach areas."
  },
  {
    id: "brow-tinting",
    num: "18",
    name: "Brow Tinting",
    shortDesc: "Custom-blended professional tint for fuller arch definition.",
    category: "grooming",
    provider: "Violeta · Clinical Esthetician",
    duration: "20 MIN",
    price: "$35",
    priceUnit: "$35",
    slug: "treatments/brow-tinting-calgary/",
    details:
      "Shade-matched to complement your natural hair and skin tone—standalone or paired with a facial."
  },
  {
    id: "waxing",
    num: "19",
    name: "Waxing Services",
    shortDesc: "Gentle, hygienic facial, underarm, and body waxing by area.",
    category: "grooming",
    provider: "Violeta · Clinical Esthetician",
    duration: "VARIES",
    price: "By area",
    priceUnit: "Listed in Square",
    slug: "treatments/waxing-calgary/",
    details:
      "Available for upper lip, underarms, Brazilian, and body zones—select your specific area directly inside Square Appointments."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Sticky Header Border, Champagne Scroll Progress & Ambient Spotlights */
  const header = document.getElementById("siteHeader");
  const headerProgress = document.getElementById("headerProgress");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      if (headerProgress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
        headerProgress.style.width = `${pct}%`;
      }
    }, { passive: true });
  }

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".spotlight-charcoal, .concierge-footer").forEach((band) => {
      band.addEventListener("mousemove", (e) => {
        const bounds = band.getBoundingClientRect();
        band.style.setProperty("--mx", `${e.clientX - bounds.left}px`);
        band.style.setProperty("--my", `${e.clientY - bounds.top}px`);
      });
    });
  }

  function updateCalgaryStatus() {
    const statusText = document.getElementById("headerStatusText");
    const statusDot = document.getElementById("headerStatusDot");
    const clinicCardStatus = document.getElementById("clinicCardStatus");
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Edmonton",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false
      }).formatToParts(new Date());
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      const day = map.weekday;
      const dec = parseInt(map.hour, 10) + parseInt(map.minute, 10) / 60;
      const isMonOrSat = day === "Mon" || day === "Sat";
      const openH = isMonOrSat ? 10 : 9;
      const closeH = isMonOrSat ? 19 : 21;
      const closeLbl = isMonOrSat ? "7:00 PM" : "9:00 PM";

      const isOpen = dec >= openH && dec < closeH;
      if (statusText && statusDot) {
        statusDot.classList.toggle("closed", !isOpen);
        statusText.textContent = isOpen
          ? `CALGARY SE · OPEN UNTIL ${closeLbl}`
          : `SUITE 760 · EVENINGS TIL 9:00 PM`;
      }
      if (clinicCardStatus) {
        clinicCardStatus.textContent = isOpen ? `OPEN NOW · TIL ${closeLbl}` : `OPEN 7 DAYS`;
      }
    } catch (_) {}
  }
  updateCalgaryStatus();

  /* 1B. Active Section Scrollspy for Homepage Navbar */
  const spyLinks = document.querySelectorAll('.nav-minimal a[href^="/#"]');
  const spySections = Array.from(spyLinks)
    .map((link) => {
      const id = link.getAttribute("href").slice(2);
      const sec = document.getElementById(id);
      return sec ? { link, sec } : null;
    })
    .filter(Boolean);

  if (spySections.length) {
    window.addEventListener("scroll", () => {
      const y = window.scrollY + 180;
      let current = null;
      spySections.forEach((item) => {
        if (y >= item.sec.offsetTop) current = item;
      });
      spySections.forEach((item) => {
        item.link.classList.toggle("active", item === current);
      });
    }, { passive: true });
  }


  /* 2. Progressive Scroll Reveal */
  document.documentElement.classList.add("js-ready");
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* 3. Interactive Hero "Skin Method & Fee Finder" + Photo & Clinician Sync */
  const focusChips = document.querySelectorAll("[data-focus-key]");
  const finderMount = document.getElementById("heroFinderResult");
  const heroBgPhoto = document.getElementById("heroBgPhoto");
  const heroClinicianCards = document.querySelectorAll("[data-clinician-card]");

  function renderHeroFinder(key, animate = true) {
    const m = HERO_METHODS[key];
    if (!m || !finderMount) return;

    focusChips.forEach((c) => c.classList.toggle("is-active", c.dataset.focusKey === key));

    heroClinicianCards.forEach((card) => {
      card.classList.toggle("is-synced", card.getAttribute("data-clinician-card") === m.clinician);
    });

    if (animate && heroBgPhoto && heroBgPhoto.src !== m.photo) {
      heroBgPhoto.style.opacity = "0.52";
      setTimeout(() => {
        heroBgPhoto.src = m.photo;
        heroBgPhoto.style.opacity = "1";
      }, 150);
    }

    finderMount.innerHTML = `
      <div class="fr-top">
        <strong>${m.title}</strong>
        <span class="fr-price">${m.price}</span>
      </div>
      <div class="fr-meta">${m.meta}</div>
      <div class="fr-actions">
        <span class="fr-provider">${m.provider}</span>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-white" style="padding:7px 12px; font-size:12px;" data-open-id="${m.id}">
            Details
          </button>
          <a href="${SQUARE_BOOKING_URL}" target="_blank" rel="noopener" class="btn btn-charcoal" style="padding:7px 13px; font-size:12px;">
            Book ↗
          </a>
        </div>
      </div>
    `;

    if (animate) {
      finderMount.classList.remove("is-animating");
      void finderMount.offsetWidth;
      finderMount.classList.add("is-animating");
    }
  }

  focusChips.forEach((chip) => {
    chip.addEventListener("click", () => renderHeroFinder(chip.dataset.focusKey));
  });
  if (finderMount) renderHeroFinder("lift", false);

  /* 4. Homepage 4-Tab Signature Menu */
  const homeMenuMount = document.getElementById("homePlainMenu");
  const homeMenuImg = document.getElementById("homeMenuPhoto");
  const homeMenuCap = document.getElementById("homeMenuCaption");
  const catPills = document.querySelectorAll("[data-home-cat]");

  function renderHomeMenu(catKey) {
    const cfg = HOME_MENU_TABS[catKey];
    if (!cfg || !homeMenuMount) return;

    catPills.forEach((p) => p.classList.toggle("is-active", p.dataset.homeCat === catKey));

    if (homeMenuImg) {
      homeMenuImg.style.opacity = "0.45";
      setTimeout(() => {
        homeMenuImg.src = cfg.photo;
        homeMenuImg.style.opacity = "1";
      }, 120);
    }
    if (homeMenuCap) homeMenuCap.textContent = cfg.caption;

    const list = cfg.items
      .map((id) => TREATMENTS.find((t) => t.id === id))
      .filter(Boolean);

    homeMenuMount.innerHTML = list
      .map(
        (t, idx) => `
        <div class="plain-row ${idx === 0 ? "is-highlighted" : ""}" data-open-id="${t.id}">
          <h3>${t.name}</h3>
          <p>${t.shortDesc}</p>
          <span class="plain-dur">${t.duration}</span>
          <div class="plain-price">${t.price}</div>
        </div>
      `
      )
      .join("");
  }

  catPills.forEach((pill) => {
    pill.addEventListener("click", () => renderHomeMenu(pill.dataset.homeCat));
  });
  if (homeMenuMount) renderHomeMenu("physician");

  /* 5. Full 19-Treatment Directory (/treatments/index.html) */
  const fullLedgerMount = document.getElementById("fullLedgerMount");
  const fullSearch = document.getElementById("treatmentSearch");
  const fullCatBtns = document.querySelectorAll("[data-full-cat]");
  const fullCountEl = document.getElementById("treatmentCount");

  let fullCat = "all";
  let fullQuery = "";

  const urlCat = new URLSearchParams(window.location.search).get("cat");
  if (urlCat && ["physician", "corrective", "facials", "grooming"].includes(urlCat)) {
    fullCat = urlCat;
    fullCatBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.fullCat === urlCat));
  }

  function renderFullLedger() {
    if (!fullLedgerMount) return;
    const q = fullQuery.trim().toLowerCase();
    const filtered = TREATMENTS.filter((t) => {
      const catMatch = fullCat === "all" || t.category === fullCat;
      const qMatch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.provider.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (fullCountEl) {
      fullCountEl.textContent = `${filtered.length} of ${TREATMENTS.length} treatments shown`;
    }

    if (!filtered.length) {
      fullLedgerMount.innerHTML = `<div style="padding:40px; text-align:center; color:var(--ink-muted);">No matching treatment. Try "dermaneedling", "HArmonyCa", or "peel".</div>`;
      return;
    }

    fullLedgerMount.innerHTML = filtered
      .map(
        (t) => `
        <div class="ledger-item" data-open-id="${t.id}">
          <span class="mono" style="font-size:11.5px; color:var(--ink-soft);">${t.num}</span>
          <div>
            <strong style="font-size:19px; letter-spacing:-0.02em; display:block;">${t.name}</strong>
            <span style="font-size:12px; color:var(--bronze); font-weight:600;">${t.provider}</span>
          </div>
          <span style="font-size:14px; color:var(--ink-muted);">${t.shortDesc}</span>
          <span class="mono" style="font-size:11.5px; color:var(--ink-muted);">${t.duration}</span>
          <strong style="text-align:right; font-size:18px;">${t.priceUnit}</strong>
        </div>
      `
      )
      .join("");
  }

  fullCatBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      fullCatBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      fullCat = btn.dataset.fullCat;
      renderFullLedger();
    });
  });

  if (fullSearch) {
    fullSearch.addEventListener("input", (e) => {
      fullQuery = e.target.value;
      renderFullLedger();
    });
  }
  renderFullLedger();

  /* 6. Slide-Over Drawer (Protocol Details + PIPA/CASL Inquiry Form) */
  const drawer = document.getElementById("sideDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerBody = document.getElementById("drawerBody");
  const drawerTitleTag = document.getElementById("drawerTitleTag");
  const drawerClose = document.getElementById("drawerClose");

  function openProtocolDrawer(id) {
    const item = TREATMENTS.find((t) => t.id === id);
    if (!item || !drawerBody) return;
    const isMD = item.category === "physician";

    if (drawerTitleTag) drawerTitleTag.textContent = `(${item.num}) CLINICAL PROTOCOL`;

    const complianceNote = isMD
      ? `Practice Discipline: Family Medicine (CPSA). Privately funded medical procedure (not covered under AHCIP). Promotional esthetics discounts do not apply.`
      : `Eligible for Violeta's 10% First-Visit Esthetics Welcome Privilege. Every facial includes a complimentary clinical skin analysis.`;

    drawerBody.innerHTML = `
      <span class="sec-tag" style="margin-bottom:12px;">${item.provider}</span>
      <h2 style="font-size:31px; margin-bottom:10px;">${item.name}</h2>
      <div style="display:flex; gap:10px; align-items:center; padding:12px 0; border-top:1px solid var(--line); border-bottom:1px solid var(--line); margin-bottom:18px;" class="mono">
        <span style="font-size:12px; color:var(--ink-muted);">${item.duration}</span>
        <span>·</span>
        <strong style="font-size:15px;">${item.priceUnit}</strong>
        <span style="font-size:11.5px; color:var(--ink-soft);">(+5% GST)</span>
      </div>
      <p style="font-size:15.5px; color:var(--ink); font-weight:500; margin:0 0 12px;">${item.shortDesc}</p>
      <p style="font-size:14.5px; color:var(--ink-muted); margin:0 0 26px; line-height:1.62;">${item.details}</p>

      <div style="display:grid; gap:10px; margin-bottom:20px;">
        <a href="${SQUARE_BOOKING_URL}" target="_blank" rel="noopener" class="btn btn-charcoal">
          Reserve via Square ↗
        </a>
        <button type="button" class="btn btn-outline" data-open-inquiry="${item.name}">
          Ask a question about this treatment
        </button>
      </div>

      <div style="padding:14px; border-radius:12px; background:var(--stone); font-size:12px; color:var(--ink-muted); line-height:1.55;">
        ${complianceNote}
      </div>
    `;

    drawer.classList.add("open");
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openWayfindingDrawer() {
    if (!drawerBody) return;
    if (drawerTitleTag) drawerTitleTag.textContent = "SUITE 760 · ARRIVAL & PARKING";

    drawerBody.innerHTML = `
      <span class="sec-tag" style="margin-bottom:12px;">SOUTHCENTRE EXECUTIVE TOWER</span>
      <h2 style="font-size:30px; margin-bottom:10px;">Parking &amp; After-6 PM Entry</h2>
      <p style="font-size:14px; color:var(--ink-muted); margin:0 0 16px;">
        11012 Macleod Trail SE, Floor 7, Suite 760 (inside District Studios — steps from Southcentre Mall &amp; Anderson LRT).
      </p>

      <svg class="wayfinding-mini-map" viewBox="0 0 440 210" role="img" aria-label="Wayfinding map for 11012 Macleod Trail SE Suite 760">
        <line x1="0" y1="52" x2="440" y2="52" stroke="rgba(250,249,246,0.06)" stroke-width="1"/>
        <line x1="0" y1="105" x2="440" y2="105" stroke="rgba(250,249,246,0.06)" stroke-width="1"/>
        <line x1="0" y1="158" x2="440" y2="158" stroke="rgba(250,249,246,0.06)" stroke-width="1"/>
        <rect x="156" y="0" width="22" height="210" fill="rgba(234,219,197,0.13)"/>
        <line x1="167" y1="0" x2="167" y2="210" stroke="rgba(234,219,197,0.48)" stroke-width="1.2" stroke-dasharray="5 5"/>
        <text x="147" y="190" fill="rgba(234,219,197,0.72)" font-family="monospace" font-size="8.5" transform="rotate(-90 147 190)">MACLEOD TRAIL SE</text>

        <rect x="0" y="162" width="440" height="11" fill="rgba(250,249,246,0.07)"/>
        <text x="16" y="189" fill="rgba(250,249,246,0.52)" font-family="monospace" font-size="8.5">ANDERSON RD SE · ANDERSON LRT</text>

        <rect x="22" y="38" width="110" height="92" fill="rgba(250,249,246,0.04)" stroke="rgba(250,249,246,0.16)" stroke-width="1"/>
        <text x="36" y="82" fill="rgba(250,249,246,0.5)" font-family="monospace" font-size="8.5">SOUTHCENTRE</text>
        <text x="36" y="95" fill="rgba(250,249,246,0.5)" font-family="monospace" font-size="8.5">MALL</text>

        <rect x="206" y="28" width="144" height="28" fill="rgba(234,219,197,0.09)" stroke="rgba(234,219,197,0.38)" stroke-dasharray="3 3"/>
        <text x="218" y="45" fill="#EADBC5" font-family="monospace" font-size="8">P · FREE NORTH VISITOR LOT</text>

        <rect x="326" y="62" width="40" height="76" fill="rgba(234,219,197,0.09)" stroke="rgba(234,219,197,0.38)" stroke-dasharray="3 3"/>
        <text x="342" y="124" fill="#EADBC5" font-family="monospace" font-size="8" transform="rotate(-90 342 124)">P · EAST LOT</text>

        <rect x="206" y="62" width="112" height="76" fill="rgba(234,219,197,0.17)" stroke="#EADBC5" stroke-width="1.4"/>
        <circle cx="262" cy="88" r="10" fill="none" stroke="#EADBC5" stroke-width="1.4" class="wf-pulse"/>
        <circle cx="262" cy="88" r="4.5" fill="#FAF9F6"/>
        <text x="218" y="114" fill="#FAF9F6" font-family="monospace" font-size="8.5" font-weight="700">SUITE 760 · FL 7</text>
        <text x="218" y="126" fill="#EADBC5" font-family="monospace" font-size="7.5">11012 MACLEOD TRL</text>
      </svg>

      <div style="display:grid; gap:10px; margin-bottom:22px;">
        <div style="padding:12px 14px; border-radius:11px; background:var(--stone); font-size:13.5px;">
          <strong style="display:block; margin-bottom:2px;">01 · Complimentary Surface Parking</strong>
          <span style="color:var(--ink-muted);">Park free in the North or East surface visitor lots surrounding Southcentre Executive Tower.</span>
        </div>
        <div style="padding:12px 14px; border-radius:11px; background:var(--champagne-soft); border:1px solid var(--champagne-border); font-size:13.5px;">
          <strong style="display:block; margin-bottom:2px;">02 · After 6:00 PM &amp; Sunday Intercom</strong>
          <span style="color:var(--ink-muted);">Tower exterior doors lock at 6 PM and on Sundays. Dial <strong>District Studios / Suite 760</strong> on the main entrance vestibule intercom for instant buzz-in.</span>
        </div>
        <div style="padding:12px 14px; border-radius:11px; background:var(--stone); font-size:13.5px;">
          <strong style="display:block; margin-bottom:2px;">03 · 7th Floor Elevators</strong>
          <span style="color:var(--ink-muted);">Take the central lobby elevators to <strong>Floor 7</strong> and follow signage to District Studios, Suite 760.</span>
        </div>
      </div>

      <div class="drawer-form-2col">
        <a href="https://maps.google.com/?q=11012+Macleod+Trail+SE+Suite+760+Calgary+AB+T2J+6A5" target="_blank" rel="noopener" class="btn btn-charcoal">
          Google Maps ↗
        </a>
        <a href="tel:+15878909697" class="btn btn-outline">
          Call (587) 890-9697
        </a>
      </div>
    `;

    drawer.classList.add("open");
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openInquiryDrawer(prefillTopic = "") {
    if (!drawerBody) return;
    if (drawerTitleTag) drawerTitleTag.textContent = "SUITE 760 · CONCIERGE DESK";

    drawerBody.innerHTML = `
      <h2 style="font-size:30px; margin-bottom:8px;">Request guidance or callback</h2>
      <p style="font-size:14px; color:var(--ink-muted); margin:0 0 20px;">
        For immediate confirmation, book online via Square. For general questions, leave a note below (please omit confidential medical history).
      </p>
      <form id="drawerContactForm" style="display:grid; gap:13px;">
        <div>
          <label style="display:block; font-size:12px; font-weight:600; margin-bottom:5px;">Full Name *</label>
          <input type="text" required style="width:100%; padding:11px 13px; border-radius:9px; border:1px solid var(--line-strong); background:var(--pearl);" />
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:5px;">Email *</label>
            <input type="email" required style="width:100%; padding:11px 13px; border-radius:9px; border:1px solid var(--line-strong); background:var(--pearl);" />
          </div>
          <div>
            <label style="display:block; font-size:12px; font-weight:600; margin-bottom:5px;">Phone *</label>
            <input type="tel" required style="width:100%; padding:11px 13px; border-radius:9px; border:1px solid var(--line-strong); background:var(--pearl);" />
          </div>
        </div>
        <div>
          <label style="display:block; font-size:12px; font-weight:600; margin-bottom:5px;">How may we help? *</label>
          <textarea rows="3" required style="width:100%; padding:11px 13px; border-radius:9px; border:1px solid var(--line-strong); background:var(--pearl);">${prefillTopic && prefillTopic !== "1" ? `Hi DermaMethod team, I have a question regarding ${prefillTopic}: ` : ""}</textarea>
        </div>
        <label style="display:flex; gap:9px; align-items:flex-start; font-size:11.5px; color:var(--ink-muted);">
          <input type="checkbox" style="margin-top:3px;" />
          <span>Optional: Send me occasional clinic updates from DermaMethod Skin Clinic (Suite 760, 11012 Macleod Trail SE). Unsubscribe anytime.</span>
        </label>
        <button type="submit" class="btn btn-charcoal" style="width:100%;">Send inquiry ↗</button>
        <p id="drawerFormSuccess" style="display:none; margin:0; font-size:13px; font-weight:600; color:var(--emerald-dot);"></p>
        <p style="margin:0; font-size:11px; color:var(--ink-soft); line-height:1.5;">
          <strong>Alberta PIPA s. 13.1:</strong> Contact details are used strictly to coordinate your inquiry and may be processed by automated CRM tools outside Canada (including the U.S.). See <a href="/privacy-policy/" style="text-decoration:underline;">Privacy Policy</a>.
        </p>
      </form>
    `;

    const form = document.getElementById("drawerContactForm");
    const msg = document.getElementById("drawerFormSuccess");
    if (form && msg) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        msg.style.display = "block";
        msg.textContent = "Preview mode: Inquiry captured cleanly!";
        form.reset();
      });
    }

    drawer.classList.add("open");
    backdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.body.addEventListener("click", (e) => {
    const openWf = e.target.closest("[data-open-wayfinding]");
    if (openWf) {
      openWayfindingDrawer();
      return;
    }
    const openTx = e.target.closest("[data-open-id]");
    if (openTx) {
      openProtocolDrawer(openTx.getAttribute("data-open-id"));
      return;
    }
    const openAsk = e.target.closest("[data-open-inquiry]");
    if (openAsk) {
      openInquiryDrawer(openAsk.getAttribute("data-open-inquiry") || "");
    }
  });

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });

  /* 7. Mobile Menu & Pitch Mode Toggle */
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileMenu.classList.toggle("open");
      mobileBtn.textContent = open ? "Close" : "Menu";
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        mobileBtn.textContent = "Menu";
      });
    });
  }

  const pitchBtn = document.getElementById("pitchToggle");
  const pitchParam = new URLSearchParams(window.location.search).get("pitch");
  if (pitchBtn) {
    if (pitchParam === "1" || pitchParam === "true") {
      document.body.classList.add("pitch-enabled", "pitch-active");
      const lbl = pitchBtn.querySelector(".pitch-label");
      if (lbl) lbl.textContent = "Pitch Notes: ON";
    }
    pitchBtn.addEventListener("click", () => {
      const on = document.body.classList.toggle("pitch-active");
      pitchBtn.querySelector(".pitch-label").textContent = on ? "Pitch Notes: ON" : "Pitch Notes: OFF";
    });
  }

  /* 8. Smooth Stat Count-Up When Reviews Strip Enters Viewport */
  const statEls = document.querySelectorAll("[data-count-int], [data-count-decimal]");
  if (statEls.length && "IntersectionObserver" in window) {
    const statObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        statObserver.unobserve(el);
        const suffix = el.getAttribute("data-suffix") || "";
        const isDecimal = el.hasAttribute("data-count-decimal");
        const target = parseFloat(el.getAttribute(isDecimal ? "data-count-decimal" : "data-count-int"));
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    statEls.forEach((el) => statObserver.observe(el));
  }
});
