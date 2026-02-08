(() => {
  const root = document.querySelector("[data-order-detail-page]");
  if (!root) {
    return;
  }

  const FALLBACK_ORDER_ID = "STK-2024-78542";
  const COPY_FEEDBACK_TIMEOUT_MS = 2000;

  const resolveOrderId = () => {
    const params = new URLSearchParams(window.location.search);
    const paramId = params.get("id");

    if (typeof paramId === "string" && paramId.trim()) {
      return paramId.trim();
    }

    const match = window.location.pathname.match(/\/orders\/([^/]+)/);
    if (match && match[1] && match[1].trim()) {
      return decodeURIComponent(match[1].trim());
    }

    return FALLBACK_ORDER_ID;
  };

  const orderId = resolveOrderId();

  root.querySelectorAll("[data-order-id]").forEach((node) => {
    node.textContent = orderId;
  });

  const copyButton = root.querySelector("[data-copy-order-id]");
  const copyStatus = root.querySelector("[data-copy-status]");

  let copyTimeout = null;

  const showCopyFeedback = () => {
    if (!copyStatus) {
      return;
    }

    copyStatus.hidden = false;

    if (copyTimeout) {
      clearTimeout(copyTimeout);
    }

    copyTimeout = window.setTimeout(() => {
      copyStatus.hidden = true;
    }, COPY_FEEDBACK_TIMEOUT_MS);
  };

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(orderId);
      } catch {
        // Ignore clipboard errors and still show feedback.
      }

      showCopyFeedback();
    });
  }

  const summaryToggle = root.querySelector("[data-summary-toggle]");
  const summaryItems = root.querySelector("[data-summary-items]");
  const summaryIconUp = root.querySelector("[data-summary-icon-up]");
  const summaryIconDown = root.querySelector("[data-summary-icon-down]");

  let showCartItems = true;

  const renderSummaryState = () => {
    if (summaryItems) {
      summaryItems.hidden = !showCartItems;
    }

    if (summaryIconUp) {
      summaryIconUp.hidden = !showCartItems;
    }

    if (summaryIconDown) {
      summaryIconDown.hidden = showCartItems;
    }

    if (summaryToggle) {
      summaryToggle.setAttribute("aria-expanded", showCartItems ? "true" : "false");
    }
  };

  if (summaryToggle) {
    summaryToggle.addEventListener("click", () => {
      showCartItems = !showCartItems;
      renderSummaryState();
    });
  }

  renderSummaryState();

  window.addEventListener("beforeunload", () => {
    if (copyTimeout) {
      clearTimeout(copyTimeout);
    }
  });
})();
