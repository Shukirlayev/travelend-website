/* ========================================================================= */
/* Global Initialization & Helper Functions                                  */
/* ========================================================================= */

/**
 * Executes a function after the document has fully loaded.
 * @param {Function} fn - The function to execute.
 */
const onDomReady = (fn) => {
  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", fn)
    : fn();
};

/* ========================================================================= */
/* Swiper Carousel Initialization                                            */
/* ========================================================================= */

const initSwiper = () => {
  new Swiper(".swiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    breakpoints: {
      480: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
};

/* ========================================================================= */
/* Scroll-spy for Navigation                                                 */
/* ========================================================================= */

const initScrollSpy = () => {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length === 0) return;

  const setActive = () => {
    const offset = 120; // Offset to activate the link before the section is fully at the top
    let current = sections[0];

    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top - offset <= 0) {
        current = sec;
      }
    });

    navLinks.forEach((link) => link.classList.remove("active"));
    const activeLink = document.querySelector(
      `.nav-link[href="#${current.id}"]`
    );
    if (activeLink) {
      activeLink.classList.add("active");
    }
  };

  window.addEventListener("scroll", setActive);
  onDomReady(setActive);
};

/* ========================================================================= */
/* Back-to-Top Button Functionality                                          */
/* ========================================================================= */

const initToTopButton = () => {
  const toTopBtn = document.getElementById("toTop");
  if (!toTopBtn) return;

  const toggleVisibility = () => {
    toTopBtn.classList.toggle("show", window.scrollY > 400);
  };

  window.addEventListener("scroll", toggleVisibility);
  onDomReady(toggleVisibility);

  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
};

/* ========================================================================= */
/* Form Handlers                                                             */
/* ========================================================================= */

const initFormHandlers = () => {
  const subscribeForm = document.querySelector(".subscribe-form");
  if (subscribeForm) {
    subscribeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("subscribe-email");
      if (emailInput && emailInput.checkValidity()) {
        alert(`Thanks for subscribing, ${emailInput.value}!`);
        subscribeForm.reset();
      } else {
        emailInput?.reportValidity();
      }
    });
  }

  const bookingForm = document.querySelector(".booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(bookingForm);
      const name = data.get("name");
      const destination = data.get("destination");
      alert(
        `Thanks ${name}! We will email your quote for ${destination} shortly.`
      );
      bookingForm.reset();
    });
  }
};

/* ========================================================================= */
/* Scroll Reveal Animation (Intersection Observer)                           */
/* ========================================================================= */

const initScrollReveal = () => {
  const animatedElements = document.querySelectorAll("[data-animate], .reveal");
  if (animatedElements.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  animatedElements.forEach((el) => observer.observe(el));
};

/* ========================================================================= */
/* Main Initialization Function                                              */
/* ========================================================================= */

const initApp = () => {
  initSwiper();
  initScrollSpy();
  initToTopButton();
  initFormHandlers();
  initScrollReveal();
};

// Start the application after the DOM is ready
onDomReady(initApp);
