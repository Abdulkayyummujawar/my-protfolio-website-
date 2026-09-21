/* ============================================================
   ABDULKAYYUM D MUJAWAR — PORTFOLIO · main.js
   Vanilla JS · no dependencies · respects prefers-reduced-motion
   ============================================================ */
(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReduced = () => reducedMotion.matches;

  /* ----------------------------------------------------------
     1. NAVBAR — scrolled state
  ---------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  let scrollTick = false;

  const onScroll = () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      navbar.classList.toggle("is-scrolled", window.scrollY > 24);
      scrollTick = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------
     2. MOBILE MENU
  ---------------------------------------------------------- */
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const navLinks = [...menu.querySelectorAll(".navbar__link")];

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navLinks.forEach((link, i) => {
      link.style.setProperty("--rd", open ? `${80 + i * 60}ms` : "0ms");
    });
  };

  toggle.addEventListener("click", () =>
    setMenu(!menu.classList.contains("is-open"))
  );

  navLinks.forEach((link) =>
    link.addEventListener("click", () => setMenu(false))
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (
      menu.classList.contains("is-open") &&
      !menu.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      setMenu(false);
    }
  });

  /* ----------------------------------------------------------
     3. SCROLLSPY — highlight active nav link
  ---------------------------------------------------------- */
  const spySections = ["about", "expertise", "bitboundpay", "work", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
    });
  };

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
  );
  spySections.forEach((s) => spy.observe(s));

  /* ----------------------------------------------------------
     4. SCROLL REVEALS — staggered
  ---------------------------------------------------------- */
  const revealEls = [...document.querySelectorAll("[data-reveal]")];
  revealEls.forEach((el, i) => {
    const siblings = el.parentElement
      ? [...el.parentElement.children].filter((c) => c.hasAttribute("data-reveal"))
      : [];
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.setProperty("--rd", `${Math.min(idx * 90, 450)}ms`);
  });

  if (isReduced()) {
    revealEls.forEach((el) => el.classList.add("in-view"));
  } else {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }

  /* ----------------------------------------------------------
     5. HERO PARALLAX — very subtle
  ---------------------------------------------------------- */
  const heroImg = document.getElementById("hero-img");
  if (heroImg && !isReduced() && window.matchMedia("(min-width: 921px)").matches) {
    let parallaxTick = false;
    window.addEventListener(
      "scroll",
      () => {
        if (parallaxTick) return;
        parallaxTick = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 900);
          heroImg.style.transform = `scale(1.15) translateY(${y * -0.045}px)`;
          parallaxTick = false;
        });
      },
      { passive: true }
    );
  }

  /* ----------------------------------------------------------
     6. AMBIENT CANVAS — tiny nodes + thin connections
     Barely noticeable. Pauses when hidden or reduced motion.
  ---------------------------------------------------------- */
  const canvas = document.getElementById("bg-net");
  if (canvas && !isReduced()) {
    const ctx = canvas.getContext("2d");
    let nodes = [];
    let raf = null;
    let W = 0, H = 0, DPR = 1;

    const build = () => {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const count = Math.min(46, Math.floor((W * H) / 34000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r: Math.random() * 1.1 + 0.5,
      }));
    };

    const LINK = 130;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = W + 20; else if (n.x > W + 20) n.x = -20;
        if (n.y < -20) n.y = H + 20; else if (n.y > H + 20) n.y = -20;
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) {
            const alpha = (1 - d / LINK) * 0.05;
            ctx.strokeStyle = `rgba(0, 210, 106, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(0, 255, 136, 0.14)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let frame = 0;
    const loop = () => {
      frame++;
      if (frame % 2 === 0) draw(); // ~30fps, calm
      raf = requestAnimationFrame(loop);
    };

    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = null; } };

    document.addEventListener("visibilitychange", () =>
      document.hidden ? stop() : start()
    );
    window.addEventListener("resize", () => { build(); });
    reducedMotion.addEventListener?.("change", () => {
      if (isReduced()) { stop(); ctx.clearRect(0, 0, W, H); } else { build(); start(); }
    });

    build();
    start();
  }

  /* ----------------------------------------------------------
     7. AI SYSTEMS — hover / focus explanations
  ---------------------------------------------------------- */
  const systemsFlow = document.querySelector(".flow--systems");
  if (systemsFlow) {
    const info = document.getElementById("systems-info");
    const defaultText = info.textContent;
    const btns = [...systemsFlow.querySelectorAll(".flow__btn")];
    const links = [...systemsFlow.querySelectorAll(".flow__link")];

    const activate = (btn) => {
      btns.forEach((b) => b.classList.toggle("is-hot", b === btn));
      const idx = btns.indexOf(btn);
      links.forEach((l, i) =>
        l.classList.toggle("is-hot", i === idx - 1 || i === idx)
      );
      info.textContent = `> ${btn.textContent.trim()} — ${btn.dataset.info}`;
      info.classList.add("is-live");
    };

    const deactivate = () => {
      btns.forEach((b) => b.classList.remove("is-hot"));
      links.forEach((l) => l.classList.remove("is-hot"));
      info.textContent = defaultText;
      info.classList.remove("is-live");
    };

    btns.forEach((btn) => {
      btn.addEventListener("mouseenter", () => activate(btn));
      btn.addEventListener("focus", () => activate(btn));
      btn.addEventListener("mouseleave", deactivate);
      btn.addEventListener("blur", deactivate);
    });
  }

  /* ----------------------------------------------------------
     8. AUTOMATION — sequential activation loop
     Runs only while section is on screen.
  ---------------------------------------------------------- */
  const autoSection = document.getElementById("automation");
  const autoNodes = autoSection
    ? [...autoSection.querySelectorAll("[data-auto]")]
    : [];
  const autoLinks = autoSection
    ? [...autoSection.querySelectorAll(".flow__link")]
    : [];

  let autoTimer = null;
  let autoIdx = -1;

  const autoStep = () => {
    autoIdx = (autoIdx + 1) % (autoNodes.length + 1);
    autoNodes.forEach((n, i) => n.classList.toggle("is-live", i === autoIdx));
    autoLinks.forEach((l, i) => l.classList.toggle("is-live", i === autoIdx - 1));
  };

  const autoStart = () => {
    if (autoTimer || isReduced()) return;
    autoIdx = -1;
    autoStep();
    autoTimer = setInterval(autoStep, 1400);
  };
  const autoStop = () => {
    clearInterval(autoTimer);
    autoTimer = null;
    autoNodes.forEach((n) => n.classList.remove("is-live"));
    autoLinks.forEach((l) => l.classList.remove("is-live"));
  };

  if (autoSection && !isReduced()) {
    const autoObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => (e.isIntersecting ? autoStart() : autoStop())),
      { threshold: 0.25 }
    );
    autoObs.observe(autoSection);
    reducedMotion.addEventListener?.("change", () =>
      isReduced() ? autoStop() : autoStart()
    );
  }
})();
