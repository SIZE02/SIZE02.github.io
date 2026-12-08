(() => {
  "use strict";

  const BUTTON_ID = "page-back-button";
  let button = null;

  function isHomePage() {
    return /^\/(?:index\.html)?$/.test(window.location.pathname);
  }

  function updateVisibility() {
    if (!button) return;
    button.classList.toggle("is-hidden", isHomePage());
  }

  function goBack() {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.href = "/";
  }

  function mount() {
    if (document.getElementById(BUTTON_ID)) {
      button = document.getElementById(BUTTON_ID);
      updateVisibility();
      return;
    }

    button = document.createElement("button");
    button.id = BUTTON_ID;
    button.type = "button";
    button.title = "返回上一页";
    button.setAttribute("aria-label", "返回上一页");
    button.innerHTML =
      '<span class="page-back-button__arrow" aria-hidden="true">←</span>' +
      '<span class="page-back-button__label">返回</span>';
    button.addEventListener("click", goBack);
    document.body.appendChild(button);
    updateVisibility();
  }

  document.addEventListener("pjax:complete", () => {
    mount();
    updateVisibility();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
