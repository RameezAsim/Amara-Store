/* ==========================================================================
   AMARA HOME — main.js
   Vanilla JS interactions shared across all pages.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- Sticky nav shadow ---------------- */
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- Mobile drawer ---------------- */
  const navToggle = document.querySelector(".nav-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  if (navToggle && drawer) {
    const closeBtn = drawer.querySelector(".close-btn");
    const backdrop = drawer.querySelector(".backdrop");
    const open = () => drawer.classList.add("is-open");
    const close = () => drawer.classList.remove("is-open");
    navToggle.addEventListener("click", open);
    closeBtn && closeBtn.addEventListener("click", close);
    backdrop && backdrop.addEventListener("click", close);
  }

  /* ---------------- Scroll reveal animations ---------------- */
  const animated = document.querySelectorAll("[data-animate]");
  if (animated.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay") || 0;
            setTimeout(() => entry.target.classList.add("in-view"), delay);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    animated.forEach((el) => io.observe(el));
  } else {
    animated.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------------- Button ripple ---------------- */
  document.querySelectorAll(".btn, .btn-icon").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------------- Toast system ---------------- */
  let toastStack = document.querySelector(".toast-stack");
  if (!toastStack) {
    toastStack = document.createElement("div");
    toastStack.className = "toast-stack";
    document.body.appendChild(toastStack);
  }
  window.showToast = function (message, icon) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML =
      (icon ||
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>') +
      "<span>" + message + "</span>";
    toastStack.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  };

  /* ---------------- Wishlist / Cart counts (localStorage-free, session state) ---------------- */
  const state = { wishlist: 0, cart: 0 };
  const wishCountEls = document.querySelectorAll(".wishlist-count");
  const cartCountEls = document.querySelectorAll(".cart-count");
  wishCountEls.forEach((el) => (state.wishlist = parseInt(el.textContent) || 0));
  cartCountEls.forEach((el) => (state.cart = parseInt(el.textContent) || 0));

  function updateCounts() {
    wishCountEls.forEach((el) => (el.textContent = state.wishlist));
    cartCountEls.forEach((el) => (el.textContent = state.cart));
  }

  document.querySelectorAll(".wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const active = btn.classList.toggle("active");
      state.wishlist += active ? 1 : -1;
      if (state.wishlist < 0) state.wishlist = 0;
      updateCounts();
      showToast(active ? "Added to wishlist" : "Removed from wishlist");
    });
  });

  document.querySelectorAll(".add-cart-btn, .add-to-cart-main").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      state.cart += 1;
      updateCounts();
      showToast("Added to cart");
    });
  });

  /* ---------------- Color variant swatches (product cards) ---------------- */
  document.querySelectorAll(".color-variants").forEach((row) => {
    row.querySelectorAll("span").forEach((sw) => {
      sw.addEventListener("click", () => {
        row.querySelectorAll("span").forEach((s) => s.classList.remove("active"));
        sw.classList.add("active");
      });
    });
  });

  /* ---------------- Accordion ---------------- */
  document.querySelectorAll(".accordion-item.open .accordion-body").forEach((body) => {
    body.style.maxHeight = body.scrollHeight + 40 + "px";
  });
  document.querySelectorAll(".accordion-head").forEach((head) => {
    head.addEventListener("click", () => {
      const item = head.closest(".accordion-item");
      const body = item.querySelector(".accordion-body");
      const isOpen = item.classList.contains("open");
      item.parentElement.querySelectorAll(".accordion-item").forEach((it) => {
        it.classList.remove("open");
        it.querySelector(".accordion-body").style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + 40 + "px";
      }
    });
  });

  /* ---------------- Filter groups (shop sidebar) ---------------- */
  document.querySelectorAll(".filter-group-head").forEach((head) => {
    head.addEventListener("click", () => {
      head.closest(".filter-group").classList.toggle("collapsed");
    });
  });

  /* ---------------- Tabs ---------------- */
  document.querySelectorAll(".tabs-head").forEach((tabHead) => {
    const wrap = tabHead.closest(".tabs-block") || tabHead.parentElement;
    tabHead.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        tabHead.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        wrap.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.classList.toggle("active", panel.getAttribute("data-tab-panel") === target);
        });
      });
    });
  });

  /* ---------------- Quantity selectors ---------------- */
  document.querySelectorAll(".qty-selector").forEach((qty) => {
    const input = qty.querySelector("input");
    qty.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        let val = parseInt(input.value) || 1;
        val = btn.classList.contains("qty-minus") ? Math.max(1, val - 1) : val + 1;
        input.value = val;
      });
    });
  });

  /* ---------------- Swatch / size selection (product details) ---------------- */
  document.querySelectorAll(".swatch-row, .size-row").forEach((row) => {
    row.querySelectorAll(".swatch, button").forEach((item) => {
      item.addEventListener("click", () => {
        row.querySelectorAll(".swatch, button").forEach((i) => i.classList.remove("active"));
        item.classList.add("active");
      });
    });
  });

  /* ---------------- Price range slider ---------------- */
  document.querySelectorAll(".price-slider input[type=range]").forEach((slider) => {
    const out = slider.closest(".price-slider").querySelector(".price-slider-values .max-val");
    if (out) {
      const update = () => (out.textContent = "$" + slider.value);
      slider.addEventListener("input", update);
      update();
    }
  });

  /* ---------------- Testimonial slider ---------------- */
  document.querySelectorAll(".testimonial-track-wrap").forEach((wrap) => {
    const track = wrap.querySelector(".testimonial-track");
    const dotsWrap = document.querySelector(".slider-controls");
    if (!track) return;
    const cards = track.children.length;
    const perView = window.innerWidth <= 480 ? 1 : window.innerWidth <= 1200 ? 2 : 3;
    const pages = Math.max(1, cards - perView + 1);
    let index = 0;
    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      for (let i = 0; i < pages; i++) {
        const dot = document.createElement("button");
        dot.className = "slider-dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", "Go to slide " + (i + 1));
        dot.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    }
    function goTo(i) {
      index = i;
      const cardWidth = track.children[0].getBoundingClientRect().width + 24;
      track.style.transform = `translateX(-${cardWidth * index}px)`;
      if (dotsWrap) {
        [...dotsWrap.children].forEach((d, di) => d.classList.toggle("active", di === i));
      }
    }
    let auto = setInterval(() => {
      index = (index + 1) % pages;
      goTo(index);
    }, 4500);
    wrap.addEventListener("mouseenter", () => clearInterval(auto));
  });

  /* ---------------- Counter animation ---------------- */
  const counters = document.querySelectorAll("[data-counter]");
  if (counters.length && "IntersectionObserver" in window) {
    const cIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute("data-counter"));
            const suffix = el.getAttribute("data-suffix") || "";
            const duration = 1400;
            const start = performance.now();
            function tick(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.floor(eased * target) + suffix;
              if (progress < 1) requestAnimationFrame(tick);
              else el.textContent = target + suffix;
            }
            requestAnimationFrame(tick);
            cIo.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => cIo.observe(el));
  }

  /* ---------------- Modal (quick view) ---------------- */
  document.querySelectorAll("[data-modal-target]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const modal = document.querySelector(trigger.getAttribute("data-modal-target"));
      if (modal) modal.classList.add("is-open");
    });
  });
  document.querySelectorAll(".modal-overlay").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".modal-close")) modal.classList.remove("is-open");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") document.querySelectorAll(".modal-overlay.is-open").forEach((m) => m.classList.remove("is-open"));
  });

  /* ---------------- View toggle (shop grid/list) ---------------- */
  document.querySelectorAll(".view-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const grid = document.querySelector(".product-grid");
      if (grid) grid.classList.toggle("list-view", btn.dataset.view === "list");
    });
  });

  /* ---------------- Pagination demo ---------------- */
  document.querySelectorAll(".pagination button[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pagination button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      window.scrollTo({ top: document.querySelector(".shop-layout")?.offsetTop - 130 || 0, behavior: "smooth" });
    });
  });

  /* ---------------- Newsletter / generic forms ---------------- */
  document.querySelectorAll("form[data-fake-submit]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast(form.getAttribute("data-success-message") || "Success!");
      form.reset();
    });
  });

  /* ---------------- Checkout step switching ---------------- */
  document.querySelectorAll("[data-goto-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-goto-step");
      document.querySelectorAll(".checkout-panel").forEach((p) => (p.style.display = p.id === target ? "block" : "none"));
      document.querySelectorAll(".checkout-steps .step").forEach((s) => {
        s.classList.toggle("active", s.getAttribute("data-step") === target);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ---------------- Payment option select ---------------- */
  document.querySelectorAll(".payment-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      opt.parentElement.querySelectorAll(".payment-option").forEach((o) => o.classList.remove("active"));
      opt.classList.add("active");
      const input = opt.querySelector("input");
      if (input) input.checked = true;
    });
  });

})();
