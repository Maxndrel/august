(() => {
  const r = document.documentElement,
    b = document.querySelector(".theme"),
    m = matchMedia("(prefers-color-scheme: dark)");
  const dark = () => (r.dataset.theme ? r.dataset.theme === "dark" : m.matches);
  const label = () => {
    b.innerHTML = dark()
      ? '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19"/></svg>'
      : '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/></svg>';
    b.setAttribute("aria-label", "Switch to " + (dark() ? "light" : "dark") + " mode");
  };
  b.onclick = () => {
    r.dataset.theme = dark() ? "light" : "dark";
    try {
      localStorage.setItem("theme", r.dataset.theme);
    } catch (e) {}
    label();
  };
  m.addEventListener("change", label);
  label();
})();
