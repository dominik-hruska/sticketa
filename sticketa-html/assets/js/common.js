const initNavbar = () => {
  const nav = document.querySelector(".navbar nav");
  if (!nav) return;

  const menuToggle = nav.querySelector(".menu-toggle");
  const drawer = nav.querySelector(".mobile-drawer");
  const backdrop = nav.querySelector(".mobile-backdrop");
  const accountButton = nav.querySelector("[data-auth-open]");
  const mobileLinks = nav.querySelectorAll(".mobile-links a");
  const docEl = document.documentElement;
  const BREAKPOINT_MD = "48rem";

  if (!menuToggle || !drawer) return;

  let isOpen = false;
  let resizeObserver = null;
  const mediaQuery = window.matchMedia(`(min-width: ${BREAKPOINT_MD})`);

  const updateNavbarHeight = () => {
    nav.style.setProperty("--navbar-height", `${nav.offsetHeight}px`);
  };

  const lockScroll = (lock) => {
    if (lock) {
      const scrollbarWidth = window.innerWidth - docEl.clientWidth;
      docEl.style.overflow = "hidden";
      docEl.style.paddingRight = scrollbarWidth > 0 ? `${scrollbarWidth}px` : "";
      return;
    }

    docEl.style.overflow = "";
    docEl.style.paddingRight = "";
  };

  const setMenuOpen = (open, returnFocus = false) => {
    isOpen = open;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true");

    if (backdrop) {
      if (open) {
        backdrop.removeAttribute("hidden");
      } else {
        backdrop.setAttribute("hidden", "");
      }
    }

    lockScroll(open);

    if (!open && returnFocus) {
      menuToggle.focus();
    }
  };

  const toggleMenu = () => setMenuOpen(!isOpen, !isOpen);
  const closeMenu = (returnFocus = false) => setMenuOpen(false, returnFocus);

  const handleMediaChange = (event) => {
    if (event.matches) closeMenu();
  };

  menuToggle.addEventListener("click", toggleMenu);
  accountButton?.addEventListener("click", () => closeMenu());
  backdrop?.addEventListener("click", () => closeMenu(true));
  mobileLinks.forEach((link) =>
    link.addEventListener("click", () => closeMenu(false))
  );

  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    }
  });

  updateNavbarHeight();
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(updateNavbarHeight);
    resizeObserver.observe(nav);
  } else {
    window.addEventListener("resize", updateNavbarHeight);
  }

  handleMediaChange(mediaQuery);
  mediaQuery.addEventListener("change", handleMediaChange);
};

const initFaqs = () => {
  const faqs = document.querySelectorAll(".faq");
  if (!faqs.length) return;

  faqs.forEach((faq) => {
    const question = faq.querySelector(".question");
    if (!question) return;

    question.addEventListener("click", () => {
      const isOpen = faq.classList.toggle("open");
      question.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
};

const initDetailToggles = () => {
  const sections = document.querySelectorAll("[data-detail-toggle]");
  if (!sections.length) return;

  sections.forEach((section) => {
    const button = section.querySelector("[data-detail-toggle-button]");
    const content = section.querySelector("[data-detail-toggle-content]");
    const icon = section.querySelector("[data-detail-toggle-icon]");

    if (!button || !content) return;

    const setExpanded = (expanded) => {
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (expanded) {
        content.removeAttribute("hidden");
      } else {
        content.setAttribute("hidden", "");
      }
      icon?.classList.toggle("is-collapsed", !expanded);
    };

    const initialExpanded = button.getAttribute("aria-expanded") !== "false";
    setExpanded(initialExpanded);

    button.addEventListener("click", () => {
      const nextExpanded = button.getAttribute("aria-expanded") !== "true";
      setExpanded(nextExpanded);
    });
  });
};

const initQuantity = () => {
  const wrappers = document.querySelectorAll("[data-quantity]");
  if (!wrappers.length) return;

  const MAX_ONLINE_QUANTITY = 100000;
  const MAX_CUSTOM_DIGITS = 6;
  const EMPTY_DISPLAY = "--";

  const parseNumber = (value) => {
    const parsed = Number.parseFloat(String(value).replace(/[^0-9.]/g, ""));
    return Number.isFinite(parsed) ? parsed : null;
  };

  const formatCurrency = (value) => {
    const rounded = Math.round(value * 100) / 100;
    const formatted = Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2);
    return `€${formatted}`;
  };

  const sanitizeDigits = (value) =>
    String(value).replace(/\D/g, "").slice(0, MAX_CUSTOM_DIGITS);

  wrappers.forEach((wrapper) => {
    const items = Array.from(wrapper.querySelectorAll("[data-quantity-item]"));
    const customButton = wrapper.querySelector("[data-quantity-custom-button]");
    const customContent = wrapper.querySelector("[data-quantity-custom-content]");
    const customIcon = wrapper.querySelector("[data-quantity-custom-icon]");
    const customRow = wrapper.querySelector("[data-quantity-custom-row]");
    const customInput = wrapper.querySelector("[data-quantity-custom-input]");
    const customPrice = wrapper.querySelector("[data-quantity-custom-price]");
    const customUnit = wrapper.querySelector("[data-quantity-custom-unit]");
    const customSale = wrapper.querySelector("[data-quantity-custom-sale]");
    const notice = wrapper
      .closest(".selection")
      ?.querySelector("[data-quantity-notice]");

    const tiers = items.map((item) => {
      const quantityText =
        item.querySelector(".quantity-item")?.textContent || "";
      const priceText = item.querySelector(".price-item")?.textContent || "";
      const unitText = item.querySelector(".unit-item")?.textContent || "";
      const saleText = item.querySelector(".sale-item")?.textContent || "";
      const quantityRaw = Number.parseFloat(
        quantityText.replace(/[^0-9.]/g, "")
      );
      const quantityValue = Number.isFinite(quantityRaw) ? quantityRaw : null;
      const unitValue = parseNumber(unitText);
      const priceValue = parseNumber(priceText);
      let resolvedUnitValue = unitValue;

      if (
        resolvedUnitValue === null &&
        priceValue !== null &&
        quantityValue !== null &&
        quantityValue !== 0
      ) {
        resolvedUnitValue = priceValue / quantityValue;
      }

      return {
        quantityValue,
        unitValue: resolvedUnitValue,
        sale: saleText.trim(),
      };
    });

    const findTierForQuantity = (qty) => {
      let selected = tiers.find((tier) => tier.quantityValue !== null) || null;
      if (!selected) return null;

      for (const tier of tiers) {
        if (tier.quantityValue !== null && tier.quantityValue <= qty) {
          selected = tier;
        }
      }

      return selected;
    };

    const setActivePreset = (activeItem) => {
      items.forEach((item) =>
        item.classList.toggle("is-active", item === activeItem)
      );
    };

    const clearActivePresets = () => {
      items.forEach((item) => item.classList.remove("is-active"));
    };

    if (items.length) {
      const defaultActive =
        items.find((item) => item.classList.contains("is-active")) || items[0];
      if (defaultActive) {
        setActivePreset(defaultActive);
      }

      items.forEach((item) => {
        item.addEventListener("click", () => {
          setActivePreset(item);
          if (customRow) {
            customRow.classList.remove("is-active");
          }
        });
      });
    }

    const setCustomActive = (isActive) => {
      if (!customRow) return;
      customRow.classList.toggle("is-active", isActive);
      if (isActive) {
        clearActivePresets();
      }
    };

    const setNoticeVisible = (visible) => {
      if (!notice) return;
      if (visible) {
        notice.removeAttribute("hidden");
      } else {
        notice.setAttribute("hidden", "");
      }
    };

    const setCustomDisplay = (display) => {
      if (customPrice) customPrice.textContent = display.price;
      if (customUnit) customUnit.textContent = display.unit;
      if (customSale) customSale.textContent = display.sale;
    };

    const getCustomQuantityValue = () => {
      if (!customInput) return null;
      const rawValue = customInput.value;
      if (!rawValue) return null;
      const parsed = Number.parseInt(rawValue, 10);
      if (!Number.isFinite(parsed) || parsed <= 0) return null;
      return Math.floor(parsed);
    };

    const updateCustomDisplay = () => {
      const qty = getCustomQuantityValue();
      const overMax = qty !== null && qty > MAX_ONLINE_QUANTITY;

      if (qty === null || overMax) {
        setCustomDisplay({
          price: EMPTY_DISPLAY,
          unit: EMPTY_DISPLAY,
          sale: EMPTY_DISPLAY,
        });
        setNoticeVisible(overMax);
        return;
      }

      const tier = findTierForQuantity(qty);
      if (!tier || tier.unitValue === null) {
        setCustomDisplay({
          price: EMPTY_DISPLAY,
          unit: EMPTY_DISPLAY,
          sale: EMPTY_DISPLAY,
        });
        setNoticeVisible(false);
        return;
      }

      setCustomDisplay({
        price: formatCurrency(qty * tier.unitValue),
        unit: `€${tier.unitValue.toFixed(2)}/unit`,
        sale: tier.sale || EMPTY_DISPLAY,
      });
      setNoticeVisible(false);
    };

    if (customRow) {
      customRow.addEventListener("click", () => {
        setCustomActive(true);
        customInput?.focus();
      });
      customRow.addEventListener("focusin", () => setCustomActive(true));
    }

    if (customInput) {
      customInput.addEventListener("input", () => {
        const digitsOnly = sanitizeDigits(customInput.value);
        if (digitsOnly !== customInput.value) {
          customInput.value = digitsOnly;
        }
        updateCustomDisplay();
      });
    }

    updateCustomDisplay();

    if (!customButton || !customContent) return;

    const setExpanded = (expanded) => {
      customButton.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (expanded) {
        customContent.removeAttribute("hidden");
      } else {
        customContent.setAttribute("hidden", "");
      }
      customIcon?.classList.toggle("is-collapsed", !expanded);
    };

    const initialExpanded = customButton.getAttribute("aria-expanded") === "true";
    setExpanded(initialExpanded);

    customButton.addEventListener("click", () => {
      const nextExpanded = customButton.getAttribute("aria-expanded") !== "true";
      setExpanded(nextExpanded);
    });
  });
};

const initUploadGuidelines = () => {
  const wrappers = document.querySelectorAll("[data-guidelines]");
  if (!wrappers.length) return;

  wrappers.forEach((wrapper) => {
    const button = wrapper.querySelector("[data-guidelines-button]");
    const content = wrapper.querySelector("[data-guidelines-content]");
    const icon = wrapper.querySelector("[data-guidelines-icon]");

    if (!button || !content) return;

    const setExpanded = (expanded) => {
      button.setAttribute("aria-expanded", expanded ? "true" : "false");
      if (expanded) {
        content.removeAttribute("hidden");
      } else {
        content.setAttribute("hidden", "");
      }
      icon?.classList.toggle("is-collapsed", !expanded);
    };

    const initialExpanded = button.getAttribute("aria-expanded") === "true";
    setExpanded(initialExpanded);

    button.addEventListener("click", () => {
      const nextExpanded = button.getAttribute("aria-expanded") !== "true";
      setExpanded(nextExpanded);
    });
  });
};

const initAuthModal = () => {
  const modal = document.querySelector("[data-auth-modal]");
  if (!modal) return;

  const openButtons = document.querySelectorAll("[data-auth-open]");
  const closeButtons = modal.querySelectorAll("[data-auth-close]");
  const auth = modal.querySelector("[data-auth]");
  const form = modal.querySelector("[data-auth-form]");
  const title = modal.querySelector("[data-auth-title]");
  const sent = modal.querySelector("[data-auth-sent]");
  const sentTitle = modal.querySelector("[data-auth-sent-title]");
  const panel = modal.querySelector(".panel");
  const backLink = modal.querySelector("[data-auth-toggle=\"login\"]");
  const extra = modal.querySelector("[data-auth-extra]");
  const toggles = modal.querySelectorAll("[data-auth-toggle]");
  const views = modal.querySelectorAll("[data-auth-view]");
  const footerLogin = modal.querySelector("[data-auth-footer=\"login\"]");
  const footerSignup = modal.querySelector("[data-auth-footer=\"signup\"]");

  if (
    !auth ||
    !form ||
    !title ||
    !sent ||
    !sentTitle ||
    !panel ||
    !backLink ||
    !extra
  ) {
    return;
  }

  const titleMap = {
    login: "Log In",
    signup: "Create your account",
    forgot: "Forgot Your Password?",
  };

  let mode = "login";
  let isOpen = false;

  const scrollToTopIfMobile = () => {
    if (window.matchMedia("(min-width: 48rem)").matches) return;
    panel.scrollTo({ top: 0, behavior: "smooth" });
  };

  const setMode = (nextMode) => {
    mode = nextMode;
    auth.dataset.authMode = nextMode;

    if (nextMode === "forgot-sent") {
      title.hidden = true;
      title.removeAttribute("id");
      sentTitle.setAttribute("id", "auth-modal-title");
      sent.hidden = false;
      form.hidden = true;
    } else {
      title.hidden = false;
      title.textContent = titleMap[nextMode] || "Log In";
      title.setAttribute("id", "auth-modal-title");
      sentTitle.removeAttribute("id");
      sent.hidden = true;
      form.hidden = false;
    }

    views.forEach((view) => {
      view.hidden = view.dataset.authView !== nextMode;
    });

    backLink.hidden = nextMode !== "forgot";
    extra.hidden = nextMode === "forgot" || nextMode === "forgot-sent";
    if (footerLogin) footerLogin.hidden = nextMode !== "login";
    if (footerSignup) footerSignup.hidden = nextMode !== "signup";

    scrollToTopIfMobile();
  };

  const openModal = () => {
    if (isOpen) return;
    isOpen = true;
    setMode("login");
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");
    openButtons.forEach((button) =>
      button.setAttribute("aria-expanded", "true")
    );
  };

  const closeModal = () => {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    openButtons.forEach((button) =>
      button.setAttribute("aria-expanded", "false")
    );

    window.setTimeout(() => {
      if (!isOpen) modal.hidden = true;
    }, 200);
  };

  openButtons.forEach((button) => button.addEventListener("click", openModal));
  closeButtons.forEach((button) => button.addEventListener("click", closeModal));

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const nextMode = toggle.dataset.authToggle;
      if (nextMode) setMode(nextMode);
    });
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (mode === "forgot") {
      setMode("forgot-sent");
    }
  });

  window.addEventListener("keydown", (event) => {
    if (!isOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
    }
  });
};

const initCartBadge = () => {
  const badges = document.querySelectorAll("[data-cart-badge]");
  const links = document.querySelectorAll("[data-cart-link]");
  if (!badges.length && !links.length) return;

  const raw = window.localStorage.getItem("cart-count");
  const parsed = Number.parseInt(raw || "0", 10);
  const count = Number.isFinite(parsed) && parsed > 0 ? parsed : 0;

  badges.forEach((badge) => {
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = String(count);
    } else {
      badge.hidden = true;
      badge.textContent = "";
    }
  });

  links.forEach((link) => {
    link.setAttribute("aria-label", count > 0 ? `Cart, ${count} items` : "Cart");
  });
};

const initBlockShapeLinks = () => {
  const cards = document.querySelectorAll(".block-shape");
  if (!cards.length) return;

  cards.forEach((card) => {
    const link = card.querySelector("a[href]");
    if (!link) return;

    card.addEventListener("click", (event) => {
      const target = event.target;
      if (target && target.closest && target.closest("a,button")) return;
      window.location.href = link.getAttribute("href") || "#";
    });
  });
};

const initYear = () => {
  const yearNodes = document.querySelectorAll("[data-current-year]");
  if (!yearNodes.length) return;

  const year = new Date().getFullYear();
  yearNodes.forEach((node) => {
    node.textContent = String(year);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initFaqs();
  initDetailToggles();
  initQuantity();
  initUploadGuidelines();
  initAuthModal();
  initBlockShapeLinks();
  initCartBadge();
  initYear();
});
