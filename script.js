// Tsamara Fahrana — concept page interactions

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

// Sticky header state
const setHeaderState = () => {
  if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
};
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

// Mobile navigation
const closeNav = () => {
  if (!nav || !navToggle) return;
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open menu");
  document.body.classList.remove("nav-open");
};

const openNav = () => {
  if (!nav || !navToggle) return;
  nav.classList.add("is-open");
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "Close menu");
  document.body.classList.add("nav-open");
};

if (navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.contains("is-open") ? closeNav() : openNav();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("is-open")) return;
    if (!event.target.closest(".site-header")) closeNav();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 940) closeNav();
  });
}

// Scroll reveals
const reveals = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reducedMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((el) => el.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px" }
  );
  reveals.forEach((el) => observer.observe(el));
}

// One FAQ open at a time
const faqs = [...document.querySelectorAll(".faq__list details")];
faqs.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqs.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

// Preselect the enquiry topic from CTA buttons
document.querySelectorAll("[data-interest]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#interest");
    if (select) select.value = link.dataset.interest;
  });
});

// Free e-book form (demo)
const ebookForm = document.querySelector("[data-ebook-form]");
if (ebookForm) {
  const input = ebookForm.querySelector("input[type='email']");
  const msg = document.querySelector("[data-ebook-msg]");

  const clearEbookError = () => {
    input.removeAttribute("aria-invalid");
    if (msg.dataset.state === "error") {
      msg.textContent = "";
      delete msg.dataset.state;
    }
  };

  input.addEventListener("input", clearEbookError);

  ebookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!isEmail(input.value)) {
      input.setAttribute("aria-invalid", "true");
      msg.dataset.state = "error";
      msg.textContent = "Please enter a valid email address.";
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    msg.dataset.state = "success";
    msg.textContent = "Thank you — the guide would arrive in your inbox. This concept form is a demo.";
    ebookForm.reset();
  });
}

// Enquiry form (demo)
const bookForm = document.querySelector("[data-book-form]");
if (bookForm) {
  const name = bookForm.querySelector("#name");
  const email = bookForm.querySelector("#email");
  const msg = document.querySelector("[data-book-msg]");

  const clearError = (field) => {
    field.removeAttribute("aria-invalid");
    if (msg.dataset.state === "error") {
      msg.textContent = "";
      delete msg.dataset.state;
    }
  };

  [name, email].forEach((field) => {
    field.addEventListener("input", () => clearError(field));
  });

  bookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!name.value.trim()) {
      name.setAttribute("aria-invalid", "true");
      msg.dataset.state = "error";
      msg.textContent = "Please add your name.";
      name.focus();
      return;
    }

    if (!isEmail(email.value)) {
      email.setAttribute("aria-invalid", "true");
      msg.dataset.state = "error";
      msg.textContent = "Please enter a valid email address.";
      email.focus();
      return;
    }

    msg.dataset.state = "success";
    msg.textContent = `Thank you, ${name.value.trim().split(" ")[0]}. In the live version this would reach Tsamara directly — this concept form is a demo.`;
    bookForm.reset();
  });
}
