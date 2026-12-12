```javascript
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav-links");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
      );

      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (
        event.target instanceof Element &&
        event.target.closest("a")
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuButton.getAttribute("aria-expanded") === "true"
      ) {
        closeMenu();
        menuButton.focus();
      }
    });
  }

  // Dynamic footer year
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  // Contact form
  const form = document.querySelector("#contact-form");

  if (!(form instanceof HTMLFormElement)) return;

  const status = document.querySelector("#form-status");

  const fields = ["name", "email", "subject", "message"];

  const getField = (fieldName) => {
    const input = form.elements.namedItem(fieldName);
    const error = document.querySelector(`#${fieldName}-error`);

    if (
      !(input instanceof HTMLInputElement ||
        input instanceof HTMLTextAreaElement) ||
      !(error instanceof HTMLElement)
    ) {
      return null;
    }

    return { input, error };
  };

  const validateField = (fieldName) => {
    const field = getField(fieldName);

    if (!field) return true;

    const { input, error } = field;
    const value = input.value.trim();

    input.setCustomValidity("");

    if (!value) {
      input.setCustomValidity("Please complete this field.");
    } else if (fieldName === "name" && value.length < 2) {
      input.setCustomValidity("Please enter at least 2 characters.");
    } else if (fieldName === "subject" && value.length < 3) {
      input.setCustomValidity("Please enter at least 3 characters.");
    } else if (fieldName === "message" && value.length < 10) {
      input.setCustomValidity("Please enter at least 10 characters.");
    } else if (fieldName === "email" && !input.validity.valid) {
      input.setCustomValidity("Please enter a valid email address.");
    }

    const isValid = input.validity.valid;

    error.textContent = input.validationMessage;
    input.setAttribute("aria-invalid", String(!isValid));

    return isValid;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    fields.forEach((fieldName) => {
      if (!validateField(fieldName)) {
        isValid = false;
      }
    });

    if (!isValid) {
      if (status) {
        status.textContent =
          "Please check the highlighted fields and try again.";
      }

      const firstInvalid = form.querySelector('[aria-invalid="true"]');

      if (firstInvalid instanceof HTMLElement) {
        firstInvalid.focus();
      }

      return;
    }

    const formData = new FormData(form);

    const name = String(formData.get("name")).trim();
    const senderEmail = String(formData.get("email")).trim();
    const subject = String(formData.get("subject")).trim();
    const message = String(formData.get("message")).trim();

    const body =
      `From: ${name}\n` +
      `Email: ${senderEmail}\n\n` +
      message;

    const mailto =
      `mailto:jahanzaibabx@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    if (status) {
      status.textContent =
        "Your email draft is ready. Review it in your email app and send it there.";
    }

    window.location.href = mailto;
  });

  // Clear validation errors while editing
  fields.forEach((fieldName) => {
    const field = getField(fieldName);

    if (!field) return;

    const { input, error } = field;

    input.addEventListener("input", () => {
      input.setCustomValidity("");
      error.textContent = "";
      input.setAttribute("aria-invalid", "false");

      if (status) {
        status.textContent = "";
      }
    });
  });
});
```