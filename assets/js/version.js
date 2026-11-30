// Edit the application version here.
const __version__ = "0.2.0";
window.__KT_APP_VERSION__ = __version__;

document.querySelectorAll("[data-app-version]").forEach((element) => {
  element.textContent = `VER ${__version__}`;
});
