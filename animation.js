/* ========================================
   PORTFOLIO ANIMATIONS
   Mobile-first | Lightweight | Accessible
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Respect reduced-motion accessibility settings
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) return;

  // Inject animation styles
  const style = document.createElement("style");

  style.textContent = `
    .js-reveal,
    .js-reveal-left,
    .js-reveal-right {
      opacity: 0;
      transition:
        opacity 600ms ease,
        transform 600ms cubic-bezier(0.2, 0.65, 0.3, 1);
    }

    .js-reveal {
      transform: translateY(20px);
    }

    .js-reveal-left {
      transform: translateX(-20px);
    }

    .js-reveal-right {
      transform: translateX(20px);
    }

    .js-reveal.is-visible,
    .js-reveal-left.is-visible,
    .js-reveal-right.is-visible {
      opacity: 1;
      transform: translate(0, 0);
    }

    .feature-card,
    .skill-card,
    .learning-topic,
    .project-feature,
    .about-card {
      transition:
        transform 220ms ease,
        border-color 220ms ease,
        background-color 220ms ease;
    }

    .feature-card:hover,
    .skill-card:hover,
    .learning-topic:hover,
    .project-feature:hover,
    .about-card:hover {
      transform: translateY(-4px);
    }

    .button {
      transition:
        transform 180ms ease,
        background-color 180ms ease,
        border-color 180ms ease;
    }

    .button:hover {
      transform: translateY(-2px);
    }

    @media (prefers-reduced-motion: reduce) {
      .js-reveal,
      .js-reveal-left,
      .js-reveal-right {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  // Define elements and their reveal animations
  const animationGroups = [
    [".hero-content", "js-reveal"],
    [".hero-art", "js-reveal-right"],
    [".project-feature", "js-reveal"],
    [".feature-card", "js-reveal"],
    [".about-card", "js-reveal"],
    [".workflow", "js-reveal"],
    [".skill-card", "js-reveal"],
    [".learning-topic", "js-reveal"],
    [".contact-aside", "js-reveal-left"],
    [".contact-form-wrap", "js-reveal-right"],
    [".cta-section", "js-reveal"]
  ];

  const animatedElements = new Set();

  animationGroups.forEach(([selector, animationClass]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (animatedElements.has(element)) return;

      animatedElements.add(element);
      element.classList.add(animationClass);

      // Stagger card animations
      if (
        element.matches(
          ".feature-card, .skill-card, .learning-topic"
        )
      ) {
        element.style.transitionDelay =
          `${Math.min(index % 4, 3) * 80}ms`;
      }
    });
  });

  // Observe elements entering the viewport
  if (!("IntersectionObserver" in window)) {
    animatedElements.forEach((element) => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        observerInstance.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  animatedElements.forEach((element) => {
    observer.observe(element);
  });
});