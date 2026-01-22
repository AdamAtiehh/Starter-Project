// Small JS only for mobile menu + year + demo search button
(() => {
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const year = document.getElementById("year");
  const searchBtn = document.getElementById("searchBtn");

  if (year) year.textContent = new Date().getFullYear();

  if (burger && menu) {
    burger.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });

    // close menu on link click (mobile)
    menu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        menu.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", () => {
      // hook your real search here later
      console.log("Search clicked");
    });
  }
})();


(function () {
  const counters = document.querySelectorAll(".stat__value[data-target]");
  if (!counters.length) return;

  const DURATION_MS = 2500; // tweak speed

  function formatNumber(n) {
    // for 1000+ it becomes 1,000 (optional)
    return n.toLocaleString();
  }

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / DURATION_MS, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);

      const current = Math.round(target * eased);
      el.textContent = formatNumber(current) + suffix;

      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  // Run once when stats enters viewport
  const stats = document.querySelector(".stats");
  if (!stats) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry.isIntersecting) return;

      counters.forEach(animateCounter);
      observer.disconnect(); // run once
    },
    { threshold: 0.35 }
  );

  observer.observe(stats);
})();


window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("is-hidden");
  }, 1000); // 2 seconds
});
