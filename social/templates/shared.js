// Fills [data-field] elements from window.__DATA and sets up the logo.
// Also exposes window.__checkOverflow() so render.mjs can warn about text that doesn't fit.
(function () {
  // Opened directly in a browser (not via render.mjs)? Then preview: sample text + scale to fit.
  const preview = !window.__DATA;
  const SAMPLE = {
    eyebrow: "Mark Trap · Ep. 1",
    subtitle: "Subtitle goes here",
    body: "Body text: one or two short lines that explain the point.",
    cta: "Watch the reel →",
    count: "01 / 06",
    footer: "@catalyzeacademy",
  };
  const d = window.__DATA || SAMPLE;
  document.querySelectorAll("[data-field]").forEach((el) => {
    const v = d[el.dataset.field];
    if (v !== undefined && v !== null) el.textContent = String(v);
  });
  if (d.theme) {
    const c = document.querySelector(".canvas");
    c.classList.remove("theme-cream", "theme-navy");
    c.classList.add("theme-" + d.theme);
  }
  const logo = document.querySelector(".logo");
  if (logo) {
    const isNavy = document.querySelector(".canvas").classList.contains("theme-navy");
    const src = isNavy ? d.__logo_dark : d.__logo_light;
    if (src) {
      logo.innerHTML = "";
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Catalyze Academy";
      logo.appendChild(img);
    }
  }
  if (preview) {
    // Logo files are only wired in by render.mjs; preview uses the brand files by relative path.
    if (logo) {
      const isNavy = document.querySelector(".canvas").classList.contains("theme-navy");
      const wordmark = logo.innerHTML;
      const img = document.createElement("img");
      img.alt = "Catalyze Academy";
      img.onload = () => { logo.innerHTML = ""; logo.appendChild(img); };
      img.onerror = () => { logo.innerHTML = wordmark; }; // keep the text wordmark
      img.src = "../../video/brand/logo/catalyze-logo-horizontal" + (isNavy ? "-dark" : "") + ".svg";
    }
    const m = (document.querySelector('meta[name="size"]') || {}).content || "1080x1350";
    const [w, h] = m.split("x").map(Number);
    const fit = () => {
      const s = Math.min(window.innerWidth / w, window.innerHeight / h, 1);
      document.body.style.transformOrigin = "0 0";
      document.body.style.transform = "scale(" + s + ")";
      document.documentElement.style.background = "#111";
    };
    fit();
    window.addEventListener("resize", fit);
  }

  window.__checkOverflow = function () {
    const bad = [];
    document.querySelectorAll("[data-fit]").forEach((el) => {
      if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) bad.push(el.dataset.fit);
    });
    return bad;
  };
})();
