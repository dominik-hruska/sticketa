const initNavbar = () => {
  const nav = document.querySelector(".navbar nav");
  if (!nav) return;

  const menuToggle = nav.querySelector(".menu-toggle");
  const drawer = nav.querySelector(".mobile-drawer");
  const backdrop = nav.querySelector(".mobile-backdrop");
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

  wrappers.forEach((wrapper) => {
    const items = Array.from(wrapper.querySelectorAll("[data-quantity-item]"));
    if (items.length) {
      const setActive = (activeItem) => {
        items.forEach((item) =>
          item.classList.toggle("is-active", item === activeItem)
        );
      };

      const defaultActive =
        items.find((item) => item.classList.contains("is-active")) || items[0];
      if (defaultActive) {
        setActive(defaultActive);
      }

      items.forEach((item) => {
        item.addEventListener("click", () => setActive(item));
      });
    }

    const customButton = wrapper.querySelector(
      "[data-quantity-custom-button]"
    );
    const customContent = wrapper.querySelector(
      "[data-quantity-custom-content]"
    );
    const customIcon = wrapper.querySelector("[data-quantity-custom-icon]");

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
  initBlockShapeLinks();
  initYear();
});
