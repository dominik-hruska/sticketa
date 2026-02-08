(() => {
  const root = document.querySelector("[data-profile-page]");
  if (!root) {
    return;
  }

  const TAB_ORDERS = "orders";
  const TAB_SETTINGS = "settings";
  const SECTION_KEYS = ["personal", "shipping", "billing", "password"];

  const state = {
    activeTab: TAB_ORDERS,
    activeEditSection: null,
    personal: {
      firstName: "Julie",
      lastName: "Kirchnerová",
      email: "julie@kirchnerova.com",
      phone: "+420 777 123 456",
    },
    shipping: {
      fullName: "Julie Kirchnerová",
      street: "Main Street 123",
      city: "110 00 Prague",
      country: "Czech Republic",
    },
    billing: {
      sameAsShipping: true,
      fullName: "Julie Kirchnerová",
      street: "Main Street 123",
      city: "110 00 Prague",
      country: "Czech Republic",
    },
    passwordMeta: {
      lastChanged: "Never",
    },
  };

  const drafts = {
    personal: { ...state.personal },
    shipping: { ...state.shipping },
    billing: { ...state.billing },
    password: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  };

  const sectionNodes = {
    personal: {
      card: root.querySelector('[data-setting-card="personal"]'),
      view: root.querySelector('[data-view-panel="personal"]'),
      edit: root.querySelector('[data-edit-panel="personal"]'),
      editButton: root.querySelector('[data-edit-open="personal"]'),
    },
    shipping: {
      card: root.querySelector('[data-setting-card="shipping"]'),
      view: root.querySelector('[data-view-panel="shipping"]'),
      edit: root.querySelector('[data-edit-panel="shipping"]'),
      editButton: root.querySelector('[data-edit-open="shipping"]'),
    },
    billing: {
      card: root.querySelector('[data-setting-card="billing"]'),
      view: root.querySelector('[data-view-panel="billing"]'),
      edit: root.querySelector('[data-edit-panel="billing"]'),
      editButton: root.querySelector('[data-edit-open="billing"]'),
    },
    password: {
      card: root.querySelector('[data-setting-card="password"]'),
      view: root.querySelector('[data-view-panel="password"]'),
      edit: root.querySelector('[data-edit-panel="password"]'),
      editButton: root.querySelector('[data-edit-open="password"]'),
    },
  };

  const personalInputs = {
    firstName: root.querySelector('[data-personal-input="firstName"]'),
    lastName: root.querySelector('[data-personal-input="lastName"]'),
    email: root.querySelector('[data-personal-input="email"]'),
    phone: root.querySelector('[data-personal-input="phone"]'),
  };

  const shippingInputs = {
    fullName: root.querySelector('[data-shipping-input="fullName"]'),
    street: root.querySelector('[data-shipping-input="street"]'),
    city: root.querySelector('[data-shipping-input="city"]'),
    country: root.querySelector('[data-shipping-input="country"]'),
  };

  const billingInputs = {
    sameAsShipping: root.querySelector('[data-billing-input="sameAsShipping"]'),
    fullName: root.querySelector('[data-billing-input="fullName"]'),
    street: root.querySelector('[data-billing-input="street"]'),
    city: root.querySelector('[data-billing-input="city"]'),
    country: root.querySelector('[data-billing-input="country"]'),
  };

  const passwordInputs = {
    currentPassword: root.querySelector('[data-password-input="currentPassword"]'),
    newPassword: root.querySelector('[data-password-input="newPassword"]'),
    confirmPassword: root.querySelector('[data-password-input="confirmPassword"]'),
  };

  const tabButtons = Array.from(root.querySelectorAll("[data-tab-button]"));
  const tabPanels = {
    [TAB_ORDERS]: root.querySelector('[data-tab-content="orders"]'),
    [TAB_SETTINGS]: root.querySelector('[data-tab-content="settings"]'),
  };

  const billingSameText = root.querySelector("[data-billing-same-text]");
  const billingAddressBlock = root.querySelector("[data-billing-address-block]");
  const billingFormGrid = root.querySelector("[data-billing-form-grid]");
  const passwordError = root.querySelector("[data-password-error]");
  const passwordSaveButton = root.querySelector('[data-edit-save="password"]');
  const passwordLastChanged = root.querySelector("[data-password-last-changed]");
  const deleteConfirm = root.querySelector("[data-delete-confirm]");
  const deleteButton = root.querySelector("[data-delete-button]");

  const personalView = {
    firstName: root.querySelector("[data-personal-first-name]"),
    lastName: root.querySelector("[data-personal-last-name]"),
    email: root.querySelector("[data-personal-email]"),
    phone: root.querySelector("[data-personal-phone]"),
  };

  const shippingView = {
    fullName: root.querySelector("[data-shipping-full-name]"),
    street: root.querySelector("[data-shipping-street]"),
    city: root.querySelector("[data-shipping-city]"),
    country: root.querySelector("[data-shipping-country]"),
  };

  const billingView = {
    fullName: root.querySelector("[data-billing-full-name]"),
    street: root.querySelector("[data-billing-street]"),
    city: root.querySelector("[data-billing-city]"),
    country: root.querySelector("[data-billing-country]"),
  };

  const readTabFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("tab") === TAB_SETTINGS ? TAB_SETTINGS : TAB_ORDERS;
  };

  const setActiveTab = (tab, updateUrl = true) => {
    state.activeTab = tab === TAB_SETTINGS ? TAB_SETTINGS : TAB_ORDERS;

    tabButtons.forEach((button) => {
      const isActive = button.dataset.tabButton === state.activeTab;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    Object.entries(tabPanels).forEach(([panelTab, panel]) => {
      if (!panel) {
        return;
      }
      panel.hidden = panelTab !== state.activeTab;
    });

    if (!updateUrl) {
      return;
    }

    const url = new URL(window.location.href);
    if (state.activeTab === TAB_SETTINGS) {
      url.searchParams.set("tab", TAB_SETTINGS);
    } else {
      url.searchParams.delete("tab");
    }

    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  };

  const resetDraft = (section) => {
    switch (section) {
      case "personal":
        drafts.personal = { ...state.personal };
        break;
      case "shipping":
        drafts.shipping = { ...state.shipping };
        break;
      case "billing":
        drafts.billing = { ...state.billing };
        break;
      case "password":
        drafts.password = {
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        };
        break;
      default:
        break;
    }
  };

  const fillDraftInputs = (section) => {
    if (section === "personal") {
      Object.entries(personalInputs).forEach(([key, input]) => {
        if (input) {
          input.value = drafts.personal[key] || "";
        }
      });
      return;
    }

    if (section === "shipping") {
      Object.entries(shippingInputs).forEach(([key, input]) => {
        if (input) {
          input.value = drafts.shipping[key] || "";
        }
      });
      return;
    }

    if (section === "billing") {
      Object.entries(billingInputs).forEach(([key, input]) => {
        if (!input) {
          return;
        }

        if (key === "sameAsShipping") {
          input.checked = Boolean(drafts.billing.sameAsShipping);
        } else {
          input.value = drafts.billing[key] || "";
        }
      });
      syncBillingFormVisibility();
      return;
    }

    if (section === "password") {
      Object.entries(passwordInputs).forEach(([key, input]) => {
        if (input) {
          input.value = drafts.password[key] || "";
        }
      });
      renderPasswordValidation();
    }
  };

  const renderViews = () => {
    if (personalView.firstName) {
      personalView.firstName.textContent = state.personal.firstName;
    }
    if (personalView.lastName) {
      personalView.lastName.textContent = state.personal.lastName;
    }
    if (personalView.email) {
      personalView.email.textContent = state.personal.email;
    }
    if (personalView.phone) {
      personalView.phone.textContent = state.personal.phone;
    }

    if (shippingView.fullName) {
      shippingView.fullName.textContent = state.shipping.fullName;
    }
    if (shippingView.street) {
      shippingView.street.textContent = state.shipping.street;
    }
    if (shippingView.city) {
      shippingView.city.textContent = state.shipping.city;
    }
    if (shippingView.country) {
      shippingView.country.textContent = state.shipping.country;
    }

    if (billingView.fullName) {
      billingView.fullName.textContent = state.billing.fullName;
    }
    if (billingView.street) {
      billingView.street.textContent = state.billing.street;
    }
    if (billingView.city) {
      billingView.city.textContent = state.billing.city;
    }
    if (billingView.country) {
      billingView.country.textContent = state.billing.country;
    }

    if (billingSameText) {
      billingSameText.hidden = !state.billing.sameAsShipping;
    }
    if (billingAddressBlock) {
      billingAddressBlock.hidden = state.billing.sameAsShipping;
    }

    if (passwordLastChanged) {
      passwordLastChanged.textContent = state.passwordMeta.lastChanged;
    }
  };

  const renderEditState = () => {
    SECTION_KEYS.forEach((section) => {
      const nodes = sectionNodes[section];
      if (!nodes) {
        return;
      }

      const isEditing = state.activeEditSection === section;
      if (nodes.card) {
        nodes.card.classList.toggle("is-editing", isEditing);
      }
      if (nodes.view) {
        nodes.view.hidden = isEditing;
      }
      if (nodes.edit) {
        nodes.edit.hidden = !isEditing;
      }
      if (nodes.editButton) {
        nodes.editButton.hidden = isEditing;
      }
    });
  };

  const passwordMismatch = () =>
    Boolean(drafts.password.confirmPassword) &&
    drafts.password.newPassword !== drafts.password.confirmPassword;

  const isPasswordSaveDisabled = () =>
    !drafts.password.newPassword.trim() ||
    drafts.password.newPassword !== drafts.password.confirmPassword;

  const renderPasswordValidation = () => {
    if (passwordError) {
      passwordError.hidden = !passwordMismatch();
    }
    if (passwordSaveButton) {
      passwordSaveButton.disabled = isPasswordSaveDisabled();
    }
  };

  const syncBillingFormVisibility = () => {
    if (billingFormGrid) {
      billingFormGrid.hidden = Boolean(drafts.billing.sameAsShipping);
    }
  };

  const openSection = (section) => {
    resetDraft(section);
    fillDraftInputs(section);
    state.activeEditSection = section;
    renderEditState();
  };

  const closeSection = (section) => {
    resetDraft(section);
    fillDraftInputs(section);

    if (state.activeEditSection === section) {
      state.activeEditSection = null;
    }

    renderEditState();
  };

  const formatDate = (value) =>
    new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(value);

  const saveSection = (section) => {
    if (section === "personal") {
      state.personal = { ...drafts.personal };
    }

    if (section === "shipping") {
      state.shipping = { ...drafts.shipping };
    }

    if (section === "billing") {
      state.billing = { ...drafts.billing };
    }

    if (section === "password") {
      renderPasswordValidation();
      if (isPasswordSaveDisabled()) {
        return;
      }

      state.passwordMeta = {
        lastChanged: formatDate(new Date()),
      };
      resetDraft("password");
      fillDraftInputs("password");
    }

    state.activeEditSection = null;
    renderViews();
    renderEditState();
  };

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTab = button.dataset.tabButton;
      setActiveTab(nextTab, true);
    });
  });

  window.addEventListener("popstate", () => {
    setActiveTab(readTabFromUrl(), false);
  });

  root.querySelectorAll("[data-edit-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.dataset.editOpen;
      if (SECTION_KEYS.includes(section)) {
        openSection(section);
      }
    });
  });

  root.querySelectorAll("[data-edit-cancel]").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.dataset.editCancel;
      if (SECTION_KEYS.includes(section)) {
        closeSection(section);
      }
    });
  });

  root.querySelectorAll("[data-edit-save]").forEach((button) => {
    button.addEventListener("click", () => {
      const section = button.dataset.editSave;
      if (SECTION_KEYS.includes(section)) {
        saveSection(section);
      }
    });
  });

  Object.entries(personalInputs).forEach(([key, input]) => {
    if (!input) {
      return;
    }

    input.addEventListener("input", () => {
      drafts.personal[key] = input.value;
    });
  });

  Object.entries(shippingInputs).forEach(([key, input]) => {
    if (!input) {
      return;
    }

    input.addEventListener("input", () => {
      drafts.shipping[key] = input.value;
    });
  });

  Object.entries(billingInputs).forEach(([key, input]) => {
    if (!input) {
      return;
    }

    if (key === "sameAsShipping") {
      input.addEventListener("change", () => {
        drafts.billing.sameAsShipping = input.checked;
        syncBillingFormVisibility();
      });
      return;
    }

    input.addEventListener("input", () => {
      drafts.billing[key] = input.value;
    });
  });

  Object.entries(passwordInputs).forEach(([key, input]) => {
    if (!input) {
      return;
    }

    input.addEventListener("input", () => {
      drafts.password[key] = input.value;
      renderPasswordValidation();
    });
  });

  if (deleteConfirm && deleteButton) {
    const syncDeleteButton = () => {
      const isChecked = deleteConfirm.checked;
      deleteButton.disabled = !isChecked;
      deleteButton.classList.toggle("btn--invalid", !isChecked);
    };

    deleteConfirm.addEventListener("change", syncDeleteButton);
    syncDeleteButton();
  }

  SECTION_KEYS.forEach((section) => {
    resetDraft(section);
    fillDraftInputs(section);
  });

  renderViews();
  renderEditState();
  setActiveTab(readTabFromUrl(), false);
})();
