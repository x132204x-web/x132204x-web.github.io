// GitHub Pages serves documents, not vinext's RSC navigation endpoints.
// Install before the framework so native fragment history cannot trigger an
// RSC request whose fallback navigates to the same fragment indefinitely.
function installStaticNavigation() {
  // Printed and previously downloaded résumés still link to the old player.
  const oldDemo = window.location.pathname.match(/^\/(zh|en)\/full\/projects\/finalace\/?$/);
  if (oldDemo && window.location.hash === "#demo") {
    window.location.replace(`/${oldDemo[1]}/full/#finalace-demo`);
    return;
  }
  const documentUrl = window.location.pathname + window.location.search;
  window.addEventListener("popstate", (event) => {
    event.stopImmediatePropagation();
    window.history.scrollRestoration = "auto";
    if (window.location.pathname + window.location.search !== documentUrl) {
      window.location.reload();
    }
  }, true);
}

export const staticNavigationScript = `(${installStaticNavigation.toString()})();`;
