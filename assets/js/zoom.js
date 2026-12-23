// Initialize medium zoom.
$(document).ready(function () {
  medium_zoom = mediumZoom("[data-zoomable]", {
    background: getComputedStyle(document.documentElement).getPropertyValue("--global-bg-color") + "ee", // + 'ee' for trasparency.
  });

  // Measure the fixed bars on each open, since they can wrap on small screens.
  medium_zoom.on("open", ({ target }) => {
    const inset = target.closest(".inset-preview");
    medium_zoom.update({
      margin: inset ? 12 : 0,
      container: inset
        ? {
            top: document.querySelector("#navbar.fixed-top")?.offsetHeight || 0,
            bottom: document.querySelector("footer.fixed-bottom")?.offsetHeight || 0,
          }
        : null,
    });
  });
});
