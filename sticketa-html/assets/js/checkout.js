const initCheckout = () => {
  const checkout = document.querySelector("[data-checkout]");
  if (!checkout) return;

  const stepsEl = checkout.querySelector("[data-steps]");
  const stepItems = Array.from(checkout.querySelectorAll("[data-step]"));
  const stepPanels = Array.from(checkout.querySelectorAll("[data-step-panel]"));
  const nextButtons = Array.from(checkout.querySelectorAll("[data-step-next]"));
  const stepActions = Array.from(checkout.querySelectorAll("[data-step-action]"));
  const backLink = checkout.querySelector("[data-step-back-link]");
  const backButton = checkout.querySelector("[data-step-back-button]");
  const confirmLink = checkout.querySelector("[data-confirm-link]");
  const confirmDisabled = checkout.querySelector("[data-confirm-disabled]");
  const summaryCount = checkout.querySelector("[data-summary-count]");
  const summaryToggle = checkout.querySelector("[data-summary-toggle]");
  const summaryItems = checkout.querySelector("[data-summary-items]");
  const toggleIcon = checkout.querySelector("[data-toggle-icon]");
  const subtotalEl = checkout.querySelector("[data-subtotal]");
  const vatEl = checkout.querySelector("[data-vat]");
  const shippingEl = checkout.querySelector("[data-shipping-value]");
  const totalEl = checkout.querySelector("[data-total]");
  const summaryDelivery = checkout.querySelector("[data-summary-delivery]");
  const deliveryRadios = Array.from(
    checkout.querySelectorAll("input[name=\"delivery\"]")
  );
  const deliveryGroups = Array.from(
    checkout.querySelectorAll(".delivery-group")
  );
  const deliveryOptionsWrapper = checkout.querySelector(".delivery-options");
  const changeDeliveryButton = checkout.querySelector("[data-change-delivery]");
  const paymentRadios = Array.from(
    checkout.querySelectorAll("input[name=\"payment\"]")
  );
  const billingToggle = checkout.querySelector("[data-billing-toggle]");
  const billingCard = checkout.querySelector("[data-billing-card]");
  const termsCheckbox = checkout.querySelector("[data-terms]");
  const designCheckbox = checkout.querySelector("[data-design]");

  const items = [
    { price: 90 },
    { price: 40 },
  ];
  const VAT_RATE = 0.21;
  const formatPrice = (value) => `€${value.toFixed(2)}`;

  const subtotalWithVat = items.reduce((sum, item) => sum + item.price, 0);
  const subtotalWithoutVat = subtotalWithVat / (1 + VAT_RATE);
  const vatAmount = subtotalWithVat - subtotalWithoutVat;

  const updateSummaryTotals = (shipping) => {
    if (subtotalEl) subtotalEl.textContent = formatPrice(subtotalWithoutVat);
    if (vatEl) vatEl.textContent = formatPrice(vatAmount);
    if (shippingEl) {
      if (shipping === 0) {
        shippingEl.textContent = "Free";
        shippingEl.classList.add("is-free");
      } else {
        shippingEl.textContent = formatPrice(shipping);
        shippingEl.classList.remove("is-free");
      }
    }

    if (totalEl) totalEl.textContent = formatPrice(subtotalWithVat + shipping);
  };

  const syncCartBadge = (count) => {
    window.localStorage.setItem("cart-count", String(count));
    document.querySelectorAll("[data-cart-badge]").forEach((badge) => {
      badge.hidden = count === 0;
      badge.textContent = count > 0 ? String(count) : "";
    });
    document.querySelectorAll("[data-cart-link]").forEach((link) => {
      link.setAttribute(
        "aria-label",
        count > 0 ? `Cart, ${count} items` : "Cart"
      );
    });
  };

  const updateDeliveryActive = () => {
    deliveryRadios.forEach((radio) => {
      const wrapper = radio.closest(".delivery-option");
      if (wrapper) {
        wrapper.classList.toggle("is-active", radio.checked);
      }
    });
  };

  const updatePaymentActive = () => {
    paymentRadios.forEach((radio) => {
      const wrapper = radio.closest(".payment-option");
      if (wrapper) {
        wrapper.classList.toggle("is-active", radio.checked);
      }
    });
  };

  const getShipping = () => {
    const selected = deliveryRadios.find((radio) => radio.checked);
    if (!selected) return 0;
    const price = Number.parseFloat(selected.dataset.deliveryPrice || "0");
    return Number.isFinite(price) ? price : 0;
  };

  const updateStepOneButton = () => {
    const stepOneButton = checkout.querySelector(
      "[data-step-action=\"1\"][data-step-next]"
    );
    if (!stepOneButton) return;
    const hasDelivery = deliveryRadios.some((radio) => radio.checked);
    stepOneButton.disabled = !hasDelivery;
    stepOneButton.classList.toggle("btn--invalid", !hasDelivery);
  };

  const updateSummaryDelivery = (step) => {
    if (!summaryDelivery) return;
    const hasDelivery = deliveryRadios.some((radio) => radio.checked);
    summaryDelivery.hidden = !(step >= 2 && hasDelivery);
  };

  const isReviewValid = () =>
    Boolean(termsCheckbox?.checked) && Boolean(designCheckbox?.checked);

  let showAllDeliveryOptions = true;

  const updateDeliveryVisibility = () => {
    const selected = deliveryRadios.find((radio) => radio.checked) || null;
    const shouldCollapse = Boolean(selected) && !showAllDeliveryOptions;

    if (deliveryOptionsWrapper) {
      deliveryOptionsWrapper.classList.toggle("is-collapsed", shouldCollapse);
    }

    if (changeDeliveryButton) {
      if (shouldCollapse) {
        changeDeliveryButton.removeAttribute("hidden");
      } else {
        changeDeliveryButton.setAttribute("hidden", "");
      }
    }

    deliveryGroups.forEach((group) => {
      const options = Array.from(group.querySelectorAll(".delivery-option"));
      let hasVisible = false;

      options.forEach((option) => {
        const input = option.querySelector("input[name=\"delivery\"]");
        const matches =
          !shouldCollapse || (input && input.value === selected?.value);
        option.hidden = !matches;
        option.style.display = matches ? "" : "none";
        if (matches) hasVisible = true;
      });

      const separator = group.querySelector(".delivery-separator");
      if (separator) {
        if (!hasVisible || shouldCollapse) {
          separator.setAttribute("hidden", "");
        } else {
          separator.removeAttribute("hidden");
        }
      }

      if (!hasVisible) {
        group.setAttribute("hidden", "");
        group.style.display = "none";
      } else {
        group.removeAttribute("hidden");
        group.style.display = "";
      }
    });
  };

  const updateConfirmState = (step) => {
    const valid = isReviewValid();
    const isReviewStep = step === 3;
    if (confirmLink) confirmLink.hidden = !isReviewStep || !valid;
    if (confirmDisabled) confirmDisabled.hidden = !isReviewStep || valid;
  };

  const updateStepsUI = (step) => {
    if (stepsEl) {
      const progress = (Math.max(1, step) - 1) / 2;
      stepsEl.style.setProperty("--steps-progress", `${progress * 100}%`);
    }

    stepItems.forEach((item) => {
      const id = Number.parseInt(item.dataset.step || "1", 10);
      const isComplete = step > id;
      const isActive = step === id;
      item.classList.toggle("is-complete", isComplete);
      item.classList.toggle("is-active", isActive);

      const circle = item.querySelector(".step-circle");
      const label = item.querySelector(".step-label");
      const check = item.querySelector("[data-step-check]");
      const number = item.querySelector("[data-step-number]");

      if (circle) {
        circle.classList.toggle("is-complete", isComplete);
        circle.classList.toggle("is-active", isActive);
      }
      if (label) {
        label.classList.toggle("is-complete", isComplete);
        label.classList.toggle("is-active", isActive);
      }
      if (check) {
        check.hidden = !isComplete;
        check.style.display = isComplete ? "" : "none";
      }
      if (number) {
        number.hidden = isComplete;
        number.style.display = isComplete ? "none" : "";
      }
    });

    stepPanels.forEach((panel) => {
      const panelStep = Number.parseInt(panel.dataset.stepPanel || "1", 10);
      const shouldHide = panelStep !== step;
      panel.hidden = shouldHide;
      panel.style.display = shouldHide ? "none" : "";
    });

    stepActions.forEach((action) => {
      const actionStep = Number.parseInt(action.dataset.stepAction || "1", 10);
      const shouldHide = actionStep !== step;
      action.hidden = shouldHide;
      action.style.display = shouldHide ? "none" : "";
    });

    if (backLink) {
      const shouldHide = step !== 1;
      backLink.hidden = shouldHide;
      backLink.style.display = shouldHide ? "none" : "";
    }
    if (backButton) {
      const shouldHide = step === 1;
      backButton.hidden = shouldHide;
      backButton.style.display = shouldHide ? "none" : "";
    }

    updateSummaryDelivery(step);
    updateConfirmState(step);
  };

  const getStepFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const value = Number.parseInt(params.get("step") || "1", 10);
    if (!Number.isFinite(value)) return 1;
    return Math.min(3, Math.max(1, value));
  };

  const setStepInUrl = (step) => {
    const url = new URL(window.location.href);
    url.searchParams.set("step", String(step));
    window.history.replaceState({}, "", url);
  };

  let currentStep = getStepFromUrl();

  const setStep = (step) => {
    currentStep = Math.min(3, Math.max(1, step));
    setStepInUrl(currentStep);
    updateStepsUI(currentStep);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  nextButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (currentStep === 1 && !deliveryRadios.some((radio) => radio.checked)) {
        return;
      }
      setStep(currentStep + 1);
      scrollToTop();
    });
  });

  backButton?.addEventListener("click", () => {
    setStep(currentStep - 1);
    scrollToTop();
  });

  window.addEventListener("popstate", () => {
    const next = getStepFromUrl();
    if (next !== currentStep) {
      currentStep = next;
      updateStepsUI(currentStep);
    }
  });

  deliveryRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      if (showAllDeliveryOptions) {
        showAllDeliveryOptions = false;
      }
      updateDeliveryActive();
      updateSummaryTotals(getShipping());
      updateStepOneButton();
      updateSummaryDelivery(currentStep);
      updateDeliveryVisibility();
    });
  });

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", updatePaymentActive);
  });

  if (billingToggle && billingCard) {
    billingToggle.addEventListener("change", () => {
      billingCard.hidden = !billingToggle.checked;
    });
  }

  [termsCheckbox, designCheckbox].forEach((checkbox) => {
    checkbox?.addEventListener("change", () => updateConfirmState(currentStep));
  });

  if (summaryToggle && summaryItems && toggleIcon) {
    summaryToggle.addEventListener("click", () => {
      const isOpen = !summaryItems.hidden;
      summaryItems.hidden = isOpen;
      toggleIcon.classList.toggle("is-open", !isOpen);
    });
  }

  changeDeliveryButton?.addEventListener("click", () => {
    showAllDeliveryOptions = true;
    updateDeliveryVisibility();
  });

  if (summaryCount) summaryCount.textContent = String(items.length);
  updateSummaryTotals(getShipping());
  updateDeliveryActive();
  updatePaymentActive();
  updateStepOneButton();
  updateDeliveryVisibility();
  setStepInUrl(currentStep);
  updateStepsUI(currentStep);
  syncCartBadge(items.length);
};

document.addEventListener("DOMContentLoaded", initCheckout);
