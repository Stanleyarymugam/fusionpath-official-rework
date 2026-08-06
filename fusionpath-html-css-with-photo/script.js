// FusionPath — vanilla JS interactivity (replaces React state/effects)

/* ---- EmailJS config ----
   1. Sign up free at https://www.emailjs.com
   2. Add an Email Service (e.g. connect your Gmail) -> copy its Service ID below.
   3. Create an Email Template with variables: {{name}} {{email}} {{phone}} {{message}}
      -> copy its Template ID below.
   4. Account -> General -> copy your Public Key below.
   Until these three values are filled in, the form will show an error message. */
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";

if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

document.addEventListener("DOMContentLoaded", () => {

  /* ---- Loading screen ---- */
  const loadingScreen = document.getElementById("loadingScreen");
  setTimeout(() => loadingScreen.classList.add("hidden"), 1400);

  /* ---- Navbar scroll + mobile menu ---- */
  const nav = document.getElementById("siteNav");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
  });
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  navToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    navToggle.textContent = isOpen ? "✕" : "☰";
  });
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle.textContent = "☰";
    })
  );

  /* ---- Animated counters (stat numbers), triggered on scroll into view ---- */
  const counters = document.querySelectorAll(".num");
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach((el) => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(tick);
  }

  /* ---- Scroll-reveal for sections/cards ---- */
  const revealTargets = document.querySelectorAll(
    ".card, .section-head, .about-grid, .hero-grid, .why-note, .testi-wrap"
  );
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealTargets.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    revealObserver.observe(el);
  });

  /* ---- Render internship tracks ---- */
  const tracksGrid = document.getElementById("tracksGrid");
  tracksGrid.innerHTML = internshipTracks.map((t, i) => `
    <div class="card track-card">
      <div style="display:flex; align-items:flex-start; justify-content:space-between;">
        <div class="track-num">${String(i + 1).padStart(2, "0")}</div>
        <span style="color:rgba(255,255,255,0.2)">↗</span>
      </div>
      <h3>${t.title}</h3>
      <p>${t.description}</p>
      <div class="track-meta">
        <span>⏱ ${t.duration}</span>
        <span>🏅 Certificate</span>
      </div>
      <a href="#contact" class="track-apply">Apply Now</a>
    </div>
  `).join("");

  /* ---- Render workshop steps ---- */
  const workshopStepsEl = document.getElementById("workshopSteps");
  workshopStepsEl.innerHTML = workshopSteps.map((s, i) => `
    <div class="workshop-step">
      <div class="workshop-num glass glow-border">${i + 1}</div>
      <h3>${s.label}</h3>
      <p>${s.description}</p>
    </div>
  `).join("");

  /* ---- Render marketing plans ---- */
  const plansGrid = document.getElementById("plansGrid");
  plansGrid.innerHTML = marketingPlans.map((p) => `
    <div class="glass glow-border plan-card ${p.featured ? "featured" : ""}">
      ${p.featured ? `<span class="plan-badge">👑 ${p.badge}</span>` : ""}
      <h3>${p.name}</h3>
      <p class="tagline">${p.tagline}</p>
      <p class="plan-price">₹${p.price}<span> /month</span></p>
      <ul class="plan-features">
        ${p.features.map((f) => `<li>✓ ${f}</li>`).join("")}
      </ul>
      <button class="btn ${p.featured ? "btn-primary" : "btn-outline"} btn-full" onclick="document.querySelector('#contact').scrollIntoView({behavior:'smooth'})">Get Started</button>
    </div>
  `).join("");

  /* ---- Render portfolio + modal ---- */
  const portfolioGrid = document.getElementById("portfolioGrid");
  portfolioGrid.innerHTML = portfolioProjects.map((p, i) => `
    <button type="button" class="card project-card" data-index="${i}">
      <div class="project-thumb">${p.category}</div>
      <span class="project-tag">${p.category}</span>
      <h3>${p.title}</h3>
      <p>${p.description}</p>
    </button>
  `).join("");

  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalClose = document.getElementById("modalClose");

  portfolioGrid.querySelectorAll(".project-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const project = portfolioProjects[btn.dataset.index];
      modalCategory.textContent = project.category;
      modalTitle.textContent = project.title;
      modalDescription.textContent = project.description;
      modal.classList.add("open");
    });
  });
  modalClose.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

  /* ---- Tech marquee ---- */
  const marqueeTrack = document.getElementById("marqueeTrack");
  const looped = [...techStack, ...techStack];
  marqueeTrack.innerHTML = looped.map((t) => `<span class="tech-pill glass">${t}</span>`).join("");

  /* ---- Testimonials rotator ---- */
  const testiList = document.getElementById("testiList");
  const testiDots = document.getElementById("testiDots");
  testiList.innerHTML = testimonials.map((t, i) => `
    <div class="testi-item ${i === 0 ? "active" : ""}" data-index="${i}">
      <p class="quote">"${t.quote}"</p>
      <p class="name">${t.name}</p>
      <p class="role">${t.role}</p>
    </div>
  `).join("");
  testiDots.innerHTML = testimonials.map((_, i) =>
    `<button class="testi-dot ${i === 0 ? "active" : ""}" data-index="${i}" aria-label="Show testimonial ${i + 1}"></button>`
  ).join("");

  let testiIndex = 0;
  function showTestimonial(i) {
    testiIndex = i;
    testiList.querySelectorAll(".testi-item").forEach((el) => el.classList.toggle("active", +el.dataset.index === i));
    testiDots.querySelectorAll(".testi-dot").forEach((el) => el.classList.toggle("active", +el.dataset.index === i));
  }
  testiDots.querySelectorAll(".testi-dot").forEach((dot) =>
    dot.addEventListener("click", () => showTestimonial(+dot.dataset.index))
  );
  setInterval(() => showTestimonial((testiIndex + 1) % testimonials.length), 5000);

  /* ---- FAQ accordion ---- */
  const faqList = document.getElementById("faqList");
  faqList.innerHTML = faqs.map((f, i) => `
    <div class="faq-item glass ${i === 0 ? "open" : ""}" data-index="${i}">
      <button class="faq-q" aria-expanded="${i === 0}">
        <span class="q">${f.question}</span>
        <span class="faq-chevron">⌄</span>
      </button>
      <div class="faq-a"><p>${f.answer}</p></div>
    </div>
  `).join("");
  faqList.querySelectorAll(".faq-item").forEach((item) => {
    item.querySelector(".faq-q").addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  /* ---- Contact form (sends via EmailJS — see config block above) ---- */
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    let valid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    nameError.style.display = name.value.trim() ? "none" : (valid = false, "block");
    emailError.style.display = emailPattern.test(email.value.trim()) ? "none" : (valid = false, "block");
    messageError.style.display = message.value.trim() ? "none" : (valid = false, "block");

    if (!valid) return;

    if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
      formStatus.textContent = "Form isn't connected yet — add your EmailJS keys in script.js (see comments at the top of the file).";
      formStatus.className = "form-status error";
      formStatus.style.display = "block";
      return;
    }

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    formStatus.style.display = "none";

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      name: name.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
      message: message.value.trim(),
    }).then(() => {
      submitBtn.textContent = "Send Message";
      submitBtn.disabled = false;
      formStatus.textContent = "Thanks — we'll get back to you shortly.";
      formStatus.className = "form-status success";
      formStatus.style.display = "block";
      form.reset();
    }).catch(() => {
      submitBtn.textContent = "Send Message";
      submitBtn.disabled = false;
      formStatus.textContent = "Something went wrong. Please try WhatsApp or email instead.";
      formStatus.className = "form-status error";
      formStatus.style.display = "block";
    });
  });

});
