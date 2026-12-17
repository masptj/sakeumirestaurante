// Feature-detect native Popover API and load polyfill only when missing
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js");
}

// Responsive navbar: measure natural inline row width and toggle .is-wide
const header = document.querySelector(".site-header");
const headerInner = header?.querySelector(".header-inner");
const siteMenu = document.getElementById("site-menu");

if (header && headerInner && siteMenu) {
  let lastCollapsedWidth = 0;

  const updateNavLayout = () => {
    const wasWide = header.classList.contains("is-wide");
    const currentWidth = header.clientWidth;

    if (!wasWide && currentWidth <= lastCollapsedWidth) {
      return;
    }

    const wasOpen = !wasWide && siteMenu.matches(":popover-open");
    header.classList.add("is-measuring", "is-wide");
    siteMenu.removeAttribute("popover");

    const fitsInline = headerInner.scrollWidth <= headerInner.clientWidth;

    if (fitsInline) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      siteMenu.setAttribute("popover", "auto");
      lastCollapsedWidth = currentWidth;
      if (wasOpen) {
        siteMenu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  const observer = new ResizeObserver(() => {
    updateNavLayout();
  });
  observer.observe(header);
  observer.observe(siteMenu);

  // Close popover when clicking an in-page anchor link on mobile
  siteMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (link && !header.classList.contains("is-wide") && siteMenu.matches(":popover-open")) {
      siteMenu.hidePopover();
    }
  });

  updateNavLayout();
}
