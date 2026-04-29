(function () {
  const nav = document.querySelector(".nav");
  const toggleBtn = document.querySelector(".nav__toggle");
  const navList = document.querySelector(".nav__list");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));

  function setAriaExpanded(expanded) {
    if (!toggleBtn) return;
    toggleBtn.setAttribute("aria-expanded", String(expanded));
  }

  // Mobile menu
  if (toggleBtn && navList && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("nav--open");
      setAriaExpanded(isOpen);
    });

    nav.addEventListener("click", (e) => {
      const link = e.target && e.target.closest && e.target.closest(".nav__link");
      if (link && nav.classList.contains("nav--open")) {
        nav.classList.remove("nav--open");
        setAriaExpanded(false);
      }
    });
  }

  // Active link highlight while scrolling
  const sections = Array.from(document.querySelectorAll("main .section[id]"));
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((en) => en.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];
      if (!visible) return;
      const id = visible.target.id;
      navLinks.forEach((a) => {
        const match = a.getAttribute("data-nav") === id;
        a.setAttribute("aria-current", match ? "true" : "false");
      });
    },
    { root: null, threshold: [0.2, 0.35, 0.5] }
  );
  sections.forEach((s) => observer.observe(s));

  // Footer year
  const yearValue = document.getElementById("yearValue");
  if (yearValue) yearValue.textContent = String(new Date().getFullYear());

  // Copy email + toast
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const emailValue = document.getElementById("emailValue");

  function showToast() {
    if (!toast) return;
    toast.hidden = false;
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      toast.hidden = true;
    }, 1800);
  }

  if (copyBtn && emailValue) {
    copyBtn.addEventListener("click", async () => {
      const email = (emailValue.textContent || "").trim();
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast();
      } catch (_err) {
        // Fallback for environments without clipboard permissions.
        const ta = document.createElement("textarea");
        ta.value = email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          showToast();
        } finally {
          document.body.removeChild(ta);
        }
      }
    });
  }

  // Skills: random-ish layout (playful scrapbook badges)
  const cloud = document.querySelector(".skillCloud");
  const tags = cloud ? Array.from(cloud.querySelectorAll(".skillTag")) : [];

  function layoutSkills() {
    if (!cloud || tags.length === 0) return;
    const rect = cloud.getBoundingClientRect();
    const w = Math.max(320, rect.width);
    const h = Math.max(320, rect.height);

    const padding = 12;
    tags.forEach((tag, i) => {
      const rDeg = (i % 2 === 0 ? -1 : 1) * (6 + (i % 3) * 2);
      const rx = (i * 97 + 13) % 100; // deterministic pseudo-random
      const ry = (i * 53 + 7) % 100;

      const x = padding + (rx / 100) * (w - padding * 2);
      const y = padding + (ry / 100) * (h - padding * 2);

      // Center the tag-ish feel by offsetting with rough width/height.
      const approxW = 140;
      const approxH = 42;
      const left = Math.min(w - approxW, Math.max(padding, x - approxW / 2));
      const top = Math.min(h - approxH, Math.max(padding, y - approxH / 2));

      tag.style.left = left + "px";
      tag.style.top = top + "px";
      tag.style.setProperty("--r", rDeg + "deg");
      // Slight per-tag animation delay makes it feel more alive.
      tag.style.animationDelay = "-" + (i * 0.35 + (i % 3) * 0.12) + "s";
    });
  }

  layoutSkills();
  window.addEventListener("resize", () => {
    // Debounce a bit to avoid layout thrash while resizing.
    window.clearTimeout(layoutSkills._t);
    layoutSkills._t = window.setTimeout(layoutSkills, 120);
  });
})();

