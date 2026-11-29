// Illustrations: draw the lines the first time a picture enters the screen,
// and let its ambient motion run only while it is visible.
const pictures = [...document.querySelectorAll<SVGElement>("[data-illustration]")];

if (pictures.length) {
  if (!("IntersectionObserver" in window)) {
    pictures.forEach((picture) => {
      picture.dataset.drawn = "true";
      picture.dataset.visible = "true";
    });
  } else {
    const watcher = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const picture = entry.target as SVGElement;
          const visible = entry.isIntersecting;
          if (picture.dataset.visible !== String(visible)) picture.dataset.visible = String(visible);
          if (visible && picture.dataset.drawn !== "true") picture.dataset.drawn = "true";
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2 }
    );
    pictures.forEach((picture) => watcher.observe(picture));
  }
}
