const initCart = () => {
  const cart = document.querySelector("[data-cart]");
  if (!cart) return;

  const items = Array.from(cart.querySelectorAll("[data-cart-item]"));
  const countEl = cart.querySelector("[data-cart-count]");
  const subtotalEl = cart.querySelector("[data-cart-subtotal]");
  const vatEl = cart.querySelector("[data-cart-vat]");
  const totalEl = cart.querySelector("[data-cart-total]");
  const promoToggle = cart.querySelector("[data-promo-toggle]");
  const promoForm = cart.querySelector("[data-promo-form]");
  const promoInput = promoForm?.querySelector(".promo-input");

  const VAT_RATE = 0.21;
  const CURRENCY = "€";

  const formatPrice = (value) => `${CURRENCY}${value.toFixed(2)}`;

  const getQuantity = (item) => {
    const valueEl = item.querySelector("[data-qty-value]");
    if (!valueEl) return 1;
    const parsed = Number.parseInt(valueEl.textContent || "1", 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  };

  const setQuantity = (item, value) => {
    const valueEl = item.querySelector("[data-qty-value]");
    if (!valueEl) return;
    valueEl.textContent = String(value);
  };

  const updateTotals = () => {
    let subtotalWithVat = 0;

    items.forEach((item) => {
      const price = Number.parseFloat(item.getAttribute("data-price") || "0");
      const quantity = getQuantity(item);
      const lineTotal = price * quantity;
      subtotalWithVat += lineTotal;

      const lineTotalEl = item.querySelector("[data-line-total]");
      if (lineTotalEl) {
        lineTotalEl.textContent = formatPrice(lineTotal);
      }
    });

    const subtotalWithoutVat = subtotalWithVat / (1 + VAT_RATE);
    const vatAmount = subtotalWithVat - subtotalWithoutVat;

    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalWithoutVat);
    if (vatEl) vatEl.textContent = formatPrice(vatAmount);
    if (totalEl) totalEl.textContent = formatPrice(subtotalWithVat);
    if (countEl) countEl.textContent = String(items.length);

    window.localStorage.setItem("cart-count", String(items.length));
    const badges = document.querySelectorAll("[data-cart-badge]");
    const links = document.querySelectorAll("[data-cart-link]");
    badges.forEach((badge) => {
      badge.hidden = items.length === 0;
      badge.textContent = items.length > 0 ? String(items.length) : "";
    });
    links.forEach((link) => {
      link.setAttribute(
        "aria-label",
        items.length > 0 ? `Cart, ${items.length} items` : "Cart"
      );
    });
  };

  items.forEach((item) => {
    const minusBtn = item.querySelector("[data-qty-minus]");
    const plusBtn = item.querySelector("[data-qty-plus]");

    if (minusBtn) {
      minusBtn.addEventListener("click", () => {
        const current = getQuantity(item);
        const next = Math.max(1, current - 1);
        setQuantity(item, next);
        updateTotals();
      });
    }

    if (plusBtn) {
      plusBtn.addEventListener("click", () => {
        const current = getQuantity(item);
        const next = current + 1;
        setQuantity(item, next);
        updateTotals();
      });
    }
  });

  promoToggle?.addEventListener("click", () => {
    promoToggle.setAttribute("hidden", "");
    promoForm?.removeAttribute("hidden");
    promoForm?.setAttribute("aria-hidden", "false");
    promoInput?.focus();
  });

  updateTotals();
};

document.addEventListener("DOMContentLoaded", initCart);
