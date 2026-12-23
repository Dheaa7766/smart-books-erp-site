/**
 * Smart Books ERP — Main Application Logic
 * - Bilingual RTL/LTR switching (Arabic & English) with persistence
 * - Centralized config integration (WhatsApp, Installer, Email, Privacy, Screenshots)
 * - Dynamic rendering of Features, Why Us, Screenshots gallery, and FAQ accordion
 * - Scroll-reveal animations, sticky header shadow, mobile navigation
 * - Transparent inquiry form (WhatsApp composer / clipboard copy)
 * - Screenshot lightbox viewer
 */

(function () {
  "use strict";

  const CONFIG = window.SMART_BOOKS_CONFIG || {};
  const I18N = window.SMART_BOOKS_I18N || {};

  const ICONS = {
    receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`,
    shoppingCart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    boxes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    rotate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    arrows: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
    landmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
    fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>`,
    bookOpen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
    scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`,
    trendingUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`,
    pieChart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    wifiOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="2" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68"/><path d="M5 13a10 10 0 0 1 5.24-2.76"/><line x1="12" x2="12.01" y1="20" y2="20"/></svg>`,
    imagePlaceholder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
  };

  let currentLang = "ar";
  try {
    const saved = localStorage.getItem("smartbooks_lang");
    if (saved === "ar" || saved === "en") currentLang = saved;
  } catch (e) {
    /* ignore storage restrictions */
  }

  let toastTimer = null;

  function showToast(message, type) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = "toast show" + (type ? " toast-" + type : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3800);
  }

  function sanitizePhone(raw) {
    return String(raw || "").replace(/[^\d]/g, "");
  }

  function buildWhatsAppUrl(message) {
    const phone = sanitizePhone(CONFIG.whatsappNumber);
    if (!phone) return "";
    const text = encodeURIComponent(message || "");
    return `https://wa.me/${phone}${text ? "?text=" + text : ""}`;
  }

  function openWhatsApp(message) {
    const url = buildWhatsAppUrl(message);
    const dict = I18N[currentLang];
    if (!url) {
      showToast(dict.toastWaNotSet, "warning");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function renderFeatures(dict) {
    const grid = document.getElementById("features-grid");
    if (!grid) return;
    grid.innerHTML = dict.features
      .map(
        (item, idx) => `
        <article class="feature-card reveal" style="transition-delay:${(idx % 4) * 50}ms">
          <div class="feature-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.fileText}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </article>`
      )
      .join("");
  }

  function renderWhyPoints(dict) {
    const list = document.getElementById("why-points");
    if (!list) return;
    list.innerHTML = dict.whyPoints
      .map(
        (item) => `
        <div class="why-item reveal">
          <span class="why-check" aria-hidden="true">${ICONS.check}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </div>`
      )
      .join("");
  }

  function renderScreenshots(dict) {
    const grid = document.getElementById("screenshots-grid");
    if (!grid) return;
    const shotsCfg = CONFIG.screenshots || {};

    grid.innerHTML = dict.shotsItems
      .map((item, idx) => {
        const src = (shotsCfg[item.key] || "").trim();
        if (src) {
          return `
          <article class="shot-card reveal" style="transition-delay:${(idx % 3) * 60}ms">
            <button type="button" class="shot-media shot-media-clickable" data-lightbox-src="${escapeAttr(src)}" data-lightbox-title="${escapeAttr(item.title)}">
              <img src="${escapeAttr(src)}" alt="${escapeAttr(item.title)}" loading="lazy" />
              <span class="shot-zoom-badge">${escapeHtml(dict.shotsZoomHint)}</span>
            </button>
            <div class="shot-body">
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.desc)}</p>
            </div>
          </article>`;
        }

        return `
        <article class="shot-card reveal" style="transition-delay:${(idx % 3) * 60}ms">
          <div class="shot-media shot-placeholder" aria-label="${escapeAttr(dict.shotsPlaceholderTitle)}">
            <div class="shot-placeholder-inner">
              <div class="shot-placeholder-icon" aria-hidden="true">${ICONS.imagePlaceholder}</div>
              <strong>${escapeHtml(dict.shotsPlaceholderTitle)}</strong>
              <span>${escapeHtml(dict.shotsPlaceholderHint)}</span>
            </div>
          </div>
          <div class="shot-body">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </article>`;
      })
      .join("");
  }

  function renderPricingPlans(dict) {
    const grid = document.getElementById("pricing-grid");
    if (!grid) return;
    const plansCfg = CONFIG.plans || [];
    const plansDict = dict.plans || {};

    grid.innerHTML = plansCfg
      .map((plan) => {
        const info = plansDict[plan.id];
        if (!info) return "";
        const badgeHtml = info.badge
          ? `<span class="plan-badge">${escapeHtml(info.badge)}</span>`
          : "";
        const featsHtml = (info.features || [])
          .map(
            (f) => `<li><span class="plan-check" aria-hidden="true">${ICONS.check}</span><span>${escapeHtml(f)}</span></li>`
          )
          .join("");
        return `
        <article class="plan-card${plan.featured ? " featured" : ""}">
          ${badgeHtml}
          <h3 class="plan-name">${escapeHtml(info.name)}</h3>
          <div class="plan-price">${escapeHtml(plan.price)}</div>
          <p class="plan-period">${escapeHtml(info.period)}</p>
          <ul class="plan-features">${featsHtml}</ul>
          <button type="button" class="btn ${plan.featured ? "btn-primary" : "btn-whatsapp"} btn-block" data-plan-wa="${escapeAttr(plan.id)}">
            <span>${escapeHtml(info.cta)}</span>
          </button>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-plan-wa]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-plan-wa");
        const info = I18N[currentLang]?.plans?.[id];
        openWhatsApp(info?.waText || CONFIG.whatsappMessages?.subscribe?.[currentLang] || "");
      });
    });
  }

  function renderFaqs(dict) {
    const container = document.getElementById("faq-list");
    if (!container) return;
    container.innerHTML = dict.faqs
      .map(
        (faq, idx) => `
        <div class="faq-item${idx === 0 ? " open" : ""}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${escapeHtml(faq.q)}</span>
            <span class="faq-chevron" aria-hidden="true">${ICONS.chevronDown}</span>
          </button>
          <div class="faq-answer" role="region">
            <div class="faq-answer-inner">${escapeHtml(faq.a)}</div>
          </div>
        </div>`
      )
      .join("");

    container.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.contains("open");
        container.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("open");
          const qBtn = el.querySelector(".faq-question");
          if (qBtn) qBtn.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  function updateConfigDrivenUi(dict) {
    const meta = CONFIG.installerMeta || {};
    const verEl = document.getElementById("meta-version");
    const sizeEl = document.getElementById("meta-size");
    const reqEl = document.getElementById("meta-req");
    const updEl = document.getElementById("meta-updated");
    const dlNote = document.getElementById("download-status-note");

    if (verEl) verEl.textContent = meta.version || dict.metaPending;
    if (sizeEl) sizeEl.textContent = meta.fileSize || dict.metaPending;
    if (reqEl) {
      const req = meta.requirements;
      reqEl.textContent =
        typeof req === "object" ? req[currentLang] || req.ar || dict.metaPending : req || dict.metaPending;
    }
    if (updEl) updEl.textContent = meta.lastUpdated || dict.metaPending;

    const installerUrl = (CONFIG.installerUrl || "").trim();
    if (dlNote) {
      dlNote.hidden = Boolean(installerUrl);
      dlNote.textContent = dict.downloadNoteUnconfigured;
    }

    const emailDisplay = document.getElementById("contact-email-display");
    if (emailDisplay) {
      emailDisplay.textContent = (CONFIG.contactEmail || "").trim() || dict.metaPending;
    }

    const waDisplay = document.getElementById("contact-wa-display");
    if (waDisplay) {
      const cleaned = sanitizePhone(CONFIG.whatsappNumber);
      waDisplay.textContent = cleaned ? "+" + cleaned : dict.metaPending;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "ar";
    const dict = I18N[currentLang];
    if (!dict) return;

    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = dict.metaTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", dict.metaDescription);

    try {
      localStorage.setItem("smartbooks_lang", currentLang);
    } catch (e) {
      /* ignore */
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (typeof dict[key] === "string") {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (typeof dict[key] === "string") {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = dict.langToggle;
      langBtn.setAttribute("aria-label", dict.langToggleAria);
    }

    const menuBtn = document.getElementById("menu-toggle");
    if (menuBtn) menuBtn.setAttribute("aria-label", dict.menuAria);

    renderFeatures(dict);
    renderWhyPoints(dict);
    renderScreenshots(dict);
    renderPricingPlans(dict);
    renderFaqs(dict);
    updateConfigDrivenUi(dict);
    observeReveals();
    bindLightboxTriggers();
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  function observeReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );
    els.forEach((el) => {
      if (!el.classList.contains("visible")) observer.observe(el);
    });
  }

  function bindLightboxTriggers() {
    const lightbox = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightbox-img");
    const lbTitle = document.getElementById("lightbox-title");
    if (!lightbox || !lbImg || !lbTitle) return;

    document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbImg.src = btn.getAttribute("data-lightbox-src");
        lbImg.alt = btn.getAttribute("data-lightbox-title") || "";
        lbTitle.textContent = btn.getAttribute("data-lightbox-title") || "";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  function composeInquiryText() {
    const name = (document.getElementById("inq-name")?.value || "").trim();
    const phone = (document.getElementById("inq-phone")?.value || "").trim();
    const msg = (document.getElementById("inq-message")?.value || "").trim();
    if (!name && !msg) return "";

    if (currentLang === "ar") {
      return [
        "السلام عليكم، أود الاستفسار عن Smart Books ERP:",
        name ? `الاسم: ${name}` : "",
        phone ? `رقم الهاتف: ${phone}` : "",
        msg ? `الرسالة: ${msg}` : ""
      ]
        .filter(Boolean)
        .join("\n");
    }
    return [
      "Hello, I would like to inquire about Smart Books ERP:",
      name ? `Name: ${name}` : "",
      phone ? `Phone: ${phone}` : "",
      msg ? `Message: ${msg}` : ""
    ]
      .filter(Boolean)
      .join("\n");
  }

  function initEvents() {
    // Language toggle
    document.getElementById("lang-toggle")?.addEventListener("click", () => {
      applyLanguage(currentLang === "ar" ? "en" : "ar");
    });

    // Mobile menu
    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    menuBtn?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });

    // Header scroll shadow
    const header = document.getElementById("site-header");
    window.addEventListener(
      "scroll",
      () => {
        header?.classList.toggle("scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // WhatsApp buttons
    document.querySelectorAll("[data-wa-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-wa-action") === "subscribe" ? "subscribe" : "general";
        const msg = CONFIG.whatsappMessages?.[type]?.[currentLang] || "";
        openWhatsApp(msg);
      });
    });

    // Download Windows Installer button
    document.getElementById("btn-download-windows")?.addEventListener("click", () => {
      const url = (CONFIG.installerUrl || "").trim();
      const dict = I18N[currentLang];
      if (!url) {
        showToast(dict.toastInstallerNotSet, "warning");
        return;
      }
      window.open(url, "_blank", "noopener,noreferrer");
    });

    // Email button
    document.getElementById("btn-contact-email")?.addEventListener("click", () => {
      const email = (CONFIG.contactEmail || "").trim();
      const dict = I18N[currentLang];
      if (!email) {
        showToast(dict.toastEmailNotSet, "warning");
        return;
      }
      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Smart Books ERP Inquiry")}`;
    });

    // Privacy policy link
    document.getElementById("link-privacy")?.addEventListener("click", (e) => {
      const url = (CONFIG.privacyPolicyUrl || "").trim();
      if (!url) {
        e.preventDefault();
        showToast(I18N[currentLang].toastPrivacyNotSet, "warning");
      } else {
        e.currentTarget.setAttribute("href", url);
      }
    });

    // Inquiry Form — Transparent (no fake server submission)
    document.getElementById("inquiry-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = composeInquiryText();
      if (!text) {
        showToast(I18N[currentLang].toastFormEmpty, "warning");
        return;
      }
      openWhatsApp(text);
    });

    document.getElementById("btn-copy-inquiry")?.addEventListener("click", () => {
      const text = composeInquiryText();
      const dict = I18N[currentLang];
      if (!text) {
        showToast(dict.toastFormEmpty, "warning");
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(dict.toastCopied, "success"))
          .catch(() => showToast(dict.toastCopyFailed, "warning"));
      } else {
        showToast(dict.toastCopyFailed, "warning");
      }
    });

    // Lightbox close
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Footer year
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEvents();
    applyLanguage(currentLang);
  });
})();
