const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navIcon = navToggle.querySelector("i");
const scrollTopButton = document.querySelector(".scroll-top");
const sections = document.querySelectorAll("main section[id]");
const menuLinks = document.querySelectorAll(".nav-links a");

const closeMenu = () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation menu");
  navIcon.classList.replace("fa-xmark", "fa-bars");
};

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navIcon.classList.toggle("fa-bars", !isOpen);
  navIcon.classList.toggle("fa-xmark", isOpen);
});

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const formatCounterValue = (value) => {
  return new Intl.NumberFormat("en-IN").format(value) + "+";
};

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  const duration = 1500;
  const startTime = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(target * eased);
    counter.textContent = formatCounterValue(value);

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      counter.textContent = formatCounterValue(target);
    }
  };

  requestAnimationFrame(tick);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.45 });

document.querySelectorAll(".counter").forEach((counter) => {
  counterObserver.observe(counter);
});

const updateActiveLink = () => {
  const scrollPosition = window.scrollY + 120;
  let activeId = "home";

  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) {
      activeId = section.id;
    }
  });

  menuLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });

  scrollTopButton.classList.toggle("visible", window.scrollY > 520);
};

window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("load", updateActiveLink);

scrollTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const handleFormSubmit = (form) => {
  const status = form.querySelector(".form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    status.textContent = "Thank you. Your message has been recorded for follow-up.";
    form.reset();

    window.setTimeout(() => {
      status.textContent = "";
    }, 5000);
  });
};

document.querySelectorAll("form").forEach(handleFormSubmit);
