// Edit the application version here.
const __version__ = "0.2.1";
window.__KT_APP_VERSION__ = __version__;
window.__KT_BUILD_ID__ = "v0.2.1-193bc11b08";
window.__KT_DATA_HASH__ = "1b3a6ab9ba30";

document.querySelectorAll("[data-app-version]").forEach((element) => {
  element.textContent = `VER ${__version__}`;
});
