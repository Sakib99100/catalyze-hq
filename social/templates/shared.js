// Fills [data-field] elements from window.__DATA and sets up the logo.
// Also exposes window.__checkOverflow() so render.mjs can warn about text that doesn't fit.
(function () {
  const d = window.__DATA || {};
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
  window.__checkOverflow = function () {
    const bad = [];
    document.querySelectorAll("[data-fit]").forEach((el) => {
      if (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1) bad.push(el.dataset.fit);
    });
    return bad;
  };
})();
