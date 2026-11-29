// Navigation: the pastel highlight follows the section on screen and the
// pointer; the pill compacts after the first scroll and steps aside while the
// reader goes down; on phones the links open as a sheet.
const header = document.querySelector<HTMLElement>("#site-header");
const nav = document.querySelector<HTMLElement>("#nav");
const highlight = nav?.querySelector<HTMLElement>(".nav-line");
const menuButton = document.querySelector<HTMLButtonElement>("#nav-toggle");
const links = [...(nav?.querySelectorAll<HTMLAnchorElement>(".nav-link") ?? [])];
const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
const onHome = location.pathname === "/";

const setData = (element: HTMLElement, key: string, value: string) => {
  if (element.dataset[key] !== value) element.dataset[key] = value;
};

if (header && nav && highlight && links.length) {
  let active: HTMLAnchorElement | undefined;

  const moveTo = (target?: HTMLElement) => {
    if (!target || target.offsetParent === null || getComputedStyle(highlight).display === "none") {
      setData(highlight, "ready", "false");
      return;
    }
    highlight.style.width = `${target.offsetWidth}px`;
    highlight.style.transform = `translateX(${target.offsetLeft}px)`;
    highlight.style.setProperty("--tone", `var(--${target.dataset.tone ?? "muted"})`);
    setData(highlight, "ready", "true");
  };

  links.forEach((link) => {
    link.addEventListener("pointerenter", () => moveTo(link));
    link.addEventListener("focus", () => moveTo(link));
  });

  nav.addEventListener("pointerleave", () => moveTo(active));
  nav.addEventListener("focusout", (event) => {
    if (!nav.contains(event.relatedTarget as Node | null)) moveTo(active);
  });

  if (onHome && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const id = visible.target.id;
        // Sections without a link (the opening, the architecture) clear it
        active = links.find((item) => item.hash === `#${id}`);
        links.forEach((item) => setData(item, "active", String(item === active)));
        moveTo(active);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2] }
    );
    sections.forEach((section) => spy.observe(section));
  }

  document.fonts?.ready.then(() => moveTo(active));
  window.addEventListener("resize", () => moveTo(active));

  // Phones: the sheet
  const setOpen = (open: boolean) => {
    setData(header, "open", String(open));
    menuButton?.setAttribute("aria-expanded", String(open));
    menuButton?.setAttribute("aria-label", open ? "Fechar menu" : "Menu");
    if (open) setData(header, "hidden", "false");
  };

  menuButton?.addEventListener("click", () => setOpen(header.dataset.open !== "true"));
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.dataset.open === "true") {
      setOpen(false);
      menuButton?.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (header.dataset.open === "true" && !header.contains(event.target as Node)) setOpen(false);
  });

  // Compact after the first scroll; step aside going down, return going up
  let lastY = window.scrollY;
  let scheduled = false;
  const update = () => {
    scheduled = false;
    const y = window.scrollY;
    setData(header, "compact", String(y > 24));
    if (header.dataset.open !== "true") {
      if (y < 160) setData(header, "hidden", "false");
      else if (y > lastY + 6) setData(header, "hidden", "true");
      else if (y < lastY - 6) setData(header, "hidden", "false");
    }
    if (Math.abs(y - lastY) > 6) lastY = y;
  };
  update();
  window.addEventListener(
    "scroll",
    () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    },
    { passive: true }
  );
  // A keyboard user tabbing into the pill always finds it on screen
  header.addEventListener("focusin", () => setData(header, "hidden", "false"));
}
