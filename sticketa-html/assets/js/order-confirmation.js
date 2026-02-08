const initOrderConfirmation = () => {
  const page = document.querySelector("[data-order-confirmation]");
  if (!page) return;

  const copyButton = page.querySelector("[data-copy-order]");
  const orderNumberEl = page.querySelector("[data-order-number]");
  const copyStatus = page.querySelector("[data-copy-status]");

  const summaryToggle = page.querySelector("[data-summary-toggle]");
  const summaryItems = page.querySelector("[data-summary-items]");
  const toggleIcon = page.querySelector("[data-toggle-icon]");
  const summaryCount = page.querySelector("[data-summary-count]");
  const subtotalEl = page.querySelector("[data-subtotal]");
  const vatEl = page.querySelector("[data-vat]");
  const shippingEl = page.querySelector("[data-shipping-value]");
  const totalEl = page.querySelector("[data-total]");

  const items = [{ price: 90 }, { price: 40 }];
  const VAT_RATE = 0.21;
  const SHIPPING_COST = 6;

  const formatPrice = (value) => `€${value.toFixed(2)}`;

  const subtotalWithVat = items.reduce((sum, item) => sum + item.price, 0);
  const subtotalWithoutVat = subtotalWithVat / (1 + VAT_RATE);
  const vatAmount = subtotalWithVat - subtotalWithoutVat;

  const updateTotals = () => {
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalWithoutVat);
    if (vatEl) vatEl.textContent = formatPrice(vatAmount);
    if (shippingEl) shippingEl.textContent = formatPrice(SHIPPING_COST);
    if (totalEl)
      totalEl.textContent = formatPrice(subtotalWithVat + SHIPPING_COST);
  };

  const updateCartBadge = () => {
    window.localStorage.setItem("cart-count", String(items.length));
    document.querySelectorAll("[data-cart-badge]").forEach((badge) => {
      badge.hidden = items.length === 0;
      badge.textContent = items.length > 0 ? String(items.length) : "";
    });
    document.querySelectorAll("[data-cart-link]").forEach((link) => {
      link.setAttribute(
        "aria-label",
        items.length > 0 ? `Cart, ${items.length} items` : "Cart"
      );
    });
  };

  let copyTimeout = null;

  const showCopied = () => {
    if (!copyStatus) return;
    copyStatus.hidden = false;
    if (copyTimeout) window.clearTimeout(copyTimeout);
    copyTimeout = window.setTimeout(() => {
      copyStatus.hidden = true;
    }, 2000);
  };

  copyButton?.addEventListener("click", async () => {
    const text = orderNumberEl?.textContent?.trim() || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore clipboard errors and still show feedback.
    }
    showCopied();
  });

  if (summaryToggle && summaryItems && toggleIcon) {
    summaryToggle.addEventListener("click", () => {
      const isOpen = !summaryItems.hidden;
      summaryItems.hidden = isOpen;
      toggleIcon.classList.toggle("is-open", !isOpen);
    });
  }

  if (summaryCount) summaryCount.textContent = String(items.length);
  updateTotals();
  updateCartBadge();
};

document.addEventListener("DOMContentLoaded", initOrderConfirmation);
