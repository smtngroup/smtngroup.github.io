(() => {
  "use strict";
  const setLanguage = (value) => {
    const language = value === "hi" ? "hi" : "en";
    document.documentElement.lang = language;
    document.documentElement.dataset.language = language;
    document.querySelectorAll("[data-language-button]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.languageButton === language));
    });
    try { localStorage.setItem("smtn-site-language", language); } catch (_) {}
  };
  const safeUrl = (value) => {
    if (typeof value !== "string" || value.trim() === "") return null;
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.username || url.password) return null;
      return url.href;
    } catch (_) { return null; }
  };
  const config = typeof SMTN_SITE === "object" ? SMTN_SITE : {supportEmail:"",projects:{}};
  let preferred = "en";
  try { preferred = localStorage.getItem("smtn-site-language") || "en"; } catch (_) {}
  setLanguage(preferred);
  document.querySelectorAll("[data-language-button]").forEach(button =>
    button.addEventListener("click", () => setLanguage(button.dataset.languageButton))
  );
  for (const anchor of document.querySelectorAll("[data-project][data-url-key]")) {
    const url = safeUrl(config.projects?.[anchor.dataset.project]?.[anchor.dataset.urlKey]);
    if (url) { anchor.href = url; anchor.hidden = false; }
    else { anchor.removeAttribute("href"); anchor.hidden = true; }
  }
  const email = String(config.supportEmail || "").trim();
  if (/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)) {
    document.querySelectorAll("[data-support-email]").forEach(node => {
      const link = document.createElement("a");
      link.textContent = email;
      link.href = "mailto:" + email;
      node.replaceChildren(link);
    });
    document.querySelectorAll("[data-email-pending]").forEach(node => node.hidden = true);
  }
})();
