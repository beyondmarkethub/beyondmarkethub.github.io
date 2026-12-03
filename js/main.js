/**
 * Beyond Marketing — Main Application Script
 * Handles navigation, mobile menu, interactive process timeline,
 * South India coverage map, and WhatsApp inquiry form workflow.
 */

(function () {
  "use strict";

  const PROCESS_STAGES = [
    {
      num: "01",
      title: "Market Research",
      description:
        "Understand product categories, regional demand, competition and market opportunities."
    },
    {
      num: "02",
      title: "Prospect Identification",
      description:
        "Identify relevant dealers, distributors, traders and potential buyers."
    },
    {
      num: "03",
      title: "Meetings & Requirement Analysis",
      description:
        "Connect with prospects, understand their requirements and identify suitable business opportunities."
    },
    {
      num: "04",
      title: "Product Presentation & Market Alignment",
      description:
        "Showcase relevant products based on buyer requirements and regional market conditions."
    },
    {
      num: "05",
      title: "Strategy & Action Planning",
      description:
        "Develop a customized business development plan for the client."
    },
    {
      num: "06",
      title: "Follow-ups & Relationship Building",
      description:
        "Maintain structured communication and move potential opportunities forward."
    },
    {
      num: "07",
      title: "Results & Business Growth",
      description:
        "Focus on dealer acquisition, orders, market expansion and long-term relationships."
    }
  ];

  function initHeaderAndNav() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link, .mobile-drawer-cta a");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function setDrawerOpen(open) {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      mobileDrawer.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
    }

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setDrawerOpen(!isOpen);
      });

      mobileLinks.forEach((link) => {
        link.addEventListener("click", () => setDrawerOpen(false));
      });

      document.addEventListener("click", (event) => {
        if (
          mobileDrawer.classList.contains("is-open") &&
          !mobileDrawer.contains(event.target) &&
          !menuToggle.contains(event.target)
        ) {
          setDrawerOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
          setDrawerOpen(false);
          menuToggle.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024 && mobileDrawer.classList.contains("is-open")) {
          setDrawerOpen(false);
        }
      });
    }

    function onScroll() {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      }

      const scrollPos = window.scrollY + 140;
      let currentId = "home";

      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.getAttribute("id");
        }
      });

      // Map intermediate sections to closest primary nav item
      const navAlias = {
        industries: "expertise",
        coverage: "expertise",
        achievements: "work",
        "why-us": "work"
      };
      const targetId = navAlias[currentId] || currentId;

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("active", href === `#${targetId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initCoverageMap() {
    const regionItems = document.querySelectorAll(".region-item");
    const mapRegions = document.querySelectorAll(".map-region");
    const activeLabel = document.getElementById("map-active-label");

    if (!regionItems.length || !mapRegions.length) return;

    function selectRegion(regionCode, regionName) {
      regionItems.forEach((item) => {
        item.classList.toggle("is-active", item.getAttribute("data-region") === regionCode);
      });
      mapRegions.forEach((shape) => {
        shape.classList.toggle("is-active", shape.getAttribute("data-region") === regionCode);
      });
      if (activeLabel && regionName) {
        activeLabel.textContent = regionName;
      }
    }

    regionItems.forEach((item) => {
      const code = item.getAttribute("data-region");
      const name = item.querySelector(".region-name")?.textContent || "";

      item.addEventListener("click", () => selectRegion(code, name));
      item.addEventListener("mouseenter", () => selectRegion(code, name));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectRegion(code, name);
        }
      });
    });

    mapRegions.forEach((shape) => {
      const code = shape.getAttribute("data-region");
      const name = shape.getAttribute("data-name") || "";

      shape.addEventListener("click", () => selectRegion(code, name));
      shape.addEventListener("mouseenter", () => selectRegion(code, name));
    });
  }

  function initProcessTimeline() {
    const stepButtons = document.querySelectorAll(".process-step-btn");
    const badgeEl = document.getElementById("detail-stage-badge");
    const titleEl = document.getElementById("detail-stage-title");
    const descEl = document.getElementById("detail-stage-desc");
    const progressEl = document.getElementById("process-progress-fill");
    const prevBtn = document.getElementById("process-prev");
    const nextBtn = document.getElementById("process-next");

    if (!stepButtons.length || !titleEl || !descEl) return;

    let currentIndex = 0;

    function renderStage(index) {
      currentIndex = (index + PROCESS_STAGES.length) % PROCESS_STAGES.length;
      const stage = PROCESS_STAGES[currentIndex];

      stepButtons.forEach((btn, idx) => {
        const isActive = idx === currentIndex;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      if (badgeEl) badgeEl.textContent = `Stage ${stage.num} of 0${PROCESS_STAGES.length}`;
      titleEl.textContent = stage.title;
      descEl.textContent = stage.description;
      if (progressEl) {
        const pct = ((currentIndex + 1) / PROCESS_STAGES.length) * 100;
        progressEl.style.width = `${pct.toFixed(2)}%`;
      }
    }

    stepButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => renderStage(idx));
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => renderStage(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => renderStage(currentIndex + 1));
    }

    renderStage(0);
  }

  function initInquiryForm() {
    const form = document.getElementById("inquiry-form");
    const statusEl = document.getElementById("form-status");
    const config = window.BEYOND_CONFIG || {};

    if (!form) return;

    function setStatus(message, type, fallbackUrl) {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.className = "form-status";
      if (type) statusEl.classList.add(type);
      if (fallbackUrl) {
        statusEl.appendChild(document.createTextNode(" "));
        const link = document.createElement("a");
        link.href = fallbackUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open WhatsApp Inquiry";
        statusEl.appendChild(link);
      }
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      setStatus("", "");

      const requiredFields = form.querySelectorAll("[required]");
      let firstInvalid = null;

      requiredFields.forEach((field) => {
        const valid = field.value.trim().length > 0;
        field.classList.toggle("is-invalid", !valid);
        if (!valid && !firstInvalid) {
          firstInvalid = field;
        }
      });

      const checkedMarkets = [
        ...new Set(
          Array.from(marketCheckboxes)
            .filter((cb) => cb.checked)
            .map((cb) => cb.value)
        )
      ];

      if (firstInvalid) {
        setStatus("Please fill in all required fields marked with *.", "is-error");
        firstInvalid.focus();
        return;
      }

      if (checkedMarkets.length === 0) {
        if (marketGroup) marketGroup.classList.add("is-invalid");
        setStatus("Please select at least one target market region.", "is-error");
        setMarketDropdownOpen(true);
        if (marketTrigger) marketTrigger.focus();
        return;
      }

      if (marketGroup) marketGroup.classList.remove("is-invalid");
      setMarketDropdownOpen(false);

      const data = {
        company: form.company.value.trim(),
        email: form.email.value.trim() || "Not provided",
        businessType: form.businessType.value,
        productCategory: form.productCategory.value.trim(),
        targetMarkets: checkedMarkets.join(", "),
        message: form.message.value.trim()
      };

      // Optional third-party endpoint if configured in js/config.js
      if (config.formIntegration && config.formIntegration.endpoint) {
        try {
          const response = await fetch(config.formIntegration.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
          if (response.ok) {
            setStatus("Thank you! Your inquiry has been submitted.", "is-success");
            form.reset();
            return;
          }
        } catch (err) {
          // Fall back to WhatsApp flow below if endpoint fails
        }
      }

      // Structured WhatsApp Inquiry Flow (default for static GitHub Pages)
      const contacts = config.contacts || [];
      const defaultId = config.whatsapp?.defaultRecipientId || "vinod";
      const selectedContact =
        contacts.find((c) => c.id === defaultId) ||
        contacts[0] || { name: "Vinod K. Khandelwal", whatsappNumber: "917624835664" };

      const textLines = [
        `Hello ${selectedContact.name},`,
        `I am reaching out via the Beyond Marketing website regarding a business inquiry:`,
        ``,
        `*Company Name:* ${data.company}`,
        `*Email:* ${data.email}`,
        `*Business Type:* ${data.businessType}`,
        `*Product Category:* ${data.productCategory}`,
        `*Target Markets:* ${data.targetMarkets}`,
        `*Message:* ${data.message}`
      ];

      const whatsappUrl = `https://wa.me/${selectedContact.whatsappNumber}?text=${encodeURIComponent(
        textLines.join("\n")
      )}`;

      setStatus(
        `Prepared WhatsApp inquiry for ${selectedContact.name}.`,
        "is-success",
        whatsappUrl
      );

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });

    // Clear invalid state on input or checkbox change
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid") && field.value.trim()) {
          field.classList.remove("is-invalid");
        }
      });
    });

    const marketGroup = document.getElementById("market-fieldset");
    const marketTrigger = document.getElementById("market-trigger");
    const marketTriggerContent = document.getElementById("market-trigger-content");
    const marketPanel = document.getElementById("market-panel");
    const marketCountEl = document.getElementById("market-count");
    const marketCheckboxes = form.querySelectorAll('input[name="targetMarket"]');

    function setMarketDropdownOpen(open) {
      if (!marketTrigger || !marketPanel) return;
      marketTrigger.setAttribute("aria-expanded", String(open));
      marketPanel.hidden = !open;
    }

    function updateMarketSelectionUI() {
      const selected = [
        ...new Set(
          Array.from(marketCheckboxes)
            .filter((cb) => cb.checked)
            .map((cb) => cb.value)
        )
      ];

      if (marketCountEl) {
        marketCountEl.textContent = `${selected.length} selected`;
      }

      if (marketTriggerContent) {
        marketTriggerContent.textContent = "";
        if (selected.length === 0) {
          const ph = document.createElement("span");
          ph.className = "market-placeholder";
          ph.textContent = "Select Target Markets";
          marketTriggerContent.appendChild(ph);
        } else {
          selected.forEach((region) => {
            const chip = document.createElement("span");
            chip.className = "market-selected-chip";
            chip.textContent = region;
            marketTriggerContent.appendChild(chip);
          });
        }
      }

      if (marketGroup && selected.length > 0) {
        marketGroup.classList.remove("is-invalid");
      }
    }

    if (marketTrigger && marketPanel) {
      marketTrigger.addEventListener("click", () => {
        const isOpen = marketTrigger.getAttribute("aria-expanded") === "true";
        setMarketDropdownOpen(!isOpen);
      });

      document.addEventListener("click", (event) => {
        const dropdown = document.getElementById("market-dropdown");
        if (dropdown && !dropdown.contains(event.target) && !marketPanel.hidden) {
          setMarketDropdownOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !marketPanel.hidden) {
          setMarketDropdownOpen(false);
          marketTrigger.focus();
        }
      });
    }

    marketCheckboxes.forEach((cb) => {
      cb.addEventListener("change", updateMarketSelectionUI);
    });
    updateMarketSelectionUI();
  }

  function initFooterControls() {
    const yearEl = document.getElementById("copyright-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function initConfigSync() {
    const config = window.BEYOND_CONFIG;
    if (!config || !config.email) return;
    const emailEl = document.getElementById("email-placeholder-display");
    if (emailEl && !config.email.isPlaceholder && config.email.address) {
      emailEl.textContent = "";
      const link = document.createElement("a");
      link.href = `mailto:${config.email.address}`;
      link.textContent = config.email.address;
      emailEl.appendChild(link);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initConfigSync();
    initHeaderAndNav();
    initCoverageMap();
    initProcessTimeline();
    initInquiryForm();
    initFooterControls();
  });
})();
