(() => {
  const reveal = document.querySelectorAll("[data-reveal]");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    reveal.forEach((el) => el.classList.add("is-visible"));
  } else {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    reveal.forEach((el) => io.observe(el));
  }

  const links = [...document.querySelectorAll(".nav a")];
  const pairs = links.map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) })).filter((p) => p.el);
  if ("IntersectionObserver" in window && pairs.length) {
    const nav = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.remove("is-active"));
        const hit = pairs.find((p) => p.el === e.target);
        if (hit) hit.a.classList.add("is-active");
      }),
      { rootMargin: "-35% 0px -55% 0px" }
    );
    pairs.forEach((p) => nav.observe(p.el));
  }
})();
