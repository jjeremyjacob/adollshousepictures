
/* ============================================================
   A DOLL'S HOUSE PICTURES
   SHARED SITE NAVIGATION
   navigation.js
============================================================ */

(() => {
  "use strict";

    /* ==========================================================
     SITEWIDE FAVICON
  ========================================================== */

  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/adhp.webp";
  favicon.href = new URL(
    "images/adhp.webp",
    new URL("../", document.currentScript?.src || document.baseURI)
  ).href;

  document.head.appendChild(favicon);

  const mount = document.getElementById("site-navigation");
  if (!mount) return;

  /* ==========================================================
     SHARED FILE PATHS

     navigation.js:  /js/navigation.js
     navigation.css: /css/navigation.css
     navigation.json: /data/navigation.json
     logo:            /images/adhp1.webp
  ========================================================== */

  const scriptUrl = document.currentScript?.src
    ? new URL(document.currentScript.src)
    : new URL("./js/navigation.js", document.baseURI);

  const siteRoot = new URL("../", scriptUrl);
  const configUrl = new URL("data/navigation.json", siteRoot);

  const escapeHTML = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const currentPath =
    window.location.pathname.replace(/\/$/, "") || "/";

  const isCurrentPage = url => {
    try {
      const target = new URL(url, document.baseURI);
      return target.pathname.replace(/\/$/, "") === currentPath;
    } catch {
      return false;
    }
  };


  /* ==========================================================
     NAVIGATION LINK RENDERING
  ========================================================== */

  const renderLink = link => {
    return `
      <a
        href="${escapeHTML(link.url)}"
        ${isCurrentPage(link.url) ? 'aria-current="page"' : ""}>
        ${escapeHTML(link.label)}
      </a>
    `;
  };


  /* ==========================================================
     EDITORIAL DESKTOP DROPDOWN
  ========================================================== */

  const renderDesktopLink = link => {
    if (link.children?.length) {
      const menuId = `site-nav-menu-${String(link.label)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}`;

      return `
        <div class="site-nav-dropdown">

          <button
            class="site-nav-dropdown-trigger"
            type="button"
            aria-expanded="false"
            aria-controls="${menuId}">

            ${escapeHTML(link.label)}
            <span class="site-nav-caret">⌄</span>

          </button>

          <div
            class="site-nav-dropdown-menu"
            id="${menuId}"
            aria-hidden="true">

            <div class="site-nav-dropdown-inner">

              <div class="site-nav-dropdown-heading">
                <span>SELECTED WORK</span>
                <span>${String(link.children.length).padStart(2, "0")} PROJECTS</span>
              </div>

              <div class="site-nav-dropdown-links">

                ${link.children.map((child, index) => `
                  <a
                    href="${escapeHTML(child.url)}"
                    ${isCurrentPage(child.url) ? 'aria-current="page"' : ""}>

                    <span class="site-nav-dropdown-number">
                      ${String(index + 1).padStart(2, "0")}
                    </span>

                    <span class="site-nav-dropdown-title">
                      ${escapeHTML(child.label)}
                    </span>

                    <span class="site-nav-dropdown-arrow">↗</span>

                  </a>
                `).join("")}

              </div>

              <div class="site-nav-dropdown-footer">
                A DOLL'S HOUSE PICTURES
              </div>

            </div>

          </div>

        </div>
      `;
    }

    return renderLink(link);
  };


  /* ==========================================================
     MOBILE LINK RENDERING
  ========================================================== */

  const renderMobileLink = link => {
    if (link.children?.length) {
      return `
        <div class="site-nav-mobile-group">

          <span class="site-nav-mobile-label">
            ${escapeHTML(link.label)}
          </span>

          ${link.children.map(child => `
            <a
              href="${escapeHTML(child.url)}"
              ${isCurrentPage(child.url) ? 'aria-current="page"' : ""}>
              ${escapeHTML(child.label)}
              <span>↗</span>
            </a>
          `).join("")}

        </div>
      `;
    }

    return `
      <a
        href="${escapeHTML(link.url)}"
        ${isCurrentPage(link.url) ? 'aria-current="page"' : ""}>
        ${escapeHTML(link.label)}
        <span>↗</span>
      </a>
    `;
  };


  /* ==========================================================
     NAVIGATION HTML
  ========================================================== */

  const render = config => {
    const brand = config.brand || {};
    const links = config.links || [];
    const footer = config.footer || {};
    /* Resolve logo from the site root */

    const logoSrc = brand.logo
      ? new URL(
          String(brand.logo).replace(/^\/+/, ""),
          siteRoot
        ).href
      : "";

    mount.innerHTML = `
      <header class="site-nav-header">

        <a
          class="site-nav-wordmark"
          href="/"
          aria-label="${escapeHTML(brand.name || "A Doll's House Pictures")} home">

          ${logoSrc ? `
            <img
              src="${escapeHTML(logoSrc)}"
              alt=""
              loading="eager"
              decoding="async">
          ` : ""}

          <span class="site-nav-wordmark-text">
            <span class="site-nav-wordmark-main">
              ${escapeHTML(brand.name)}
            </span>

            <span class="site-nav-wordmark-sub">
              ${escapeHTML(brand.subname)}
            </span>
          </span>

        </a>

        <div class="site-nav-center">
          ${escapeHTML(brand.description)}
          <span>·</span>
          ${escapeHTML(brand.location)}
        </div>

        <nav class="site-nav-desktop" aria-label="Main navigation">
          ${links.map(renderDesktopLink).join("")}
        </nav>

        <button
          class="site-nav-menu-button"
          type="button"
          aria-label="Open menu"
          aria-expanded="false">

          <span></span>
          <span></span>
          <span></span>

        </button>

      </header>

      <div class="site-nav-backdrop"></div>

      <aside class="site-nav-drawer" aria-hidden="true">

        <div class="site-nav-drawer-head">
          <span>Explore</span>

          <button
            type="button"
            class="site-nav-close"
            aria-label="Close menu">×</button>
        </div>

        <nav class="site-nav-mobile" aria-label="Mobile navigation">
          ${links.map(renderMobileLink).join("")}
        </nav>

        <div class="site-nav-drawer-footer">
          <span>${escapeHTML(footer.description || brand.description)}</span>
          <span>${escapeHTML(footer.location || brand.location)}</span>
        </div>

      </aside>


    `;

    initialize();
  };


  /* ==========================================================
     INTERACTIONS
  ========================================================== */

  const initialize = () => {
    const header = mount.querySelector(".site-nav-header");
    const menuButton = mount.querySelector(".site-nav-menu-button");
    const drawer = mount.querySelector(".site-nav-drawer");
    const backdrop = mount.querySelector(".site-nav-backdrop");
    const drawerClose = mount.querySelector(".site-nav-close");


    /* ==========================================================
       HIDE NAVIGATION ON SCROLL DOWN / REVEAL ON SCROLL UP
    ========================================================== */

    const scrollPositions = new WeakMap();

    const getScrollPosition = target => {
      if (target === window || target === document) {
        return (
          window.scrollY ||
          document.documentElement.scrollTop ||
          document.body.scrollTop ||
          0
        );
      }

      if (target && typeof target.scrollTop === "number") {
        return target.scrollTop;
      }

      return window.scrollY || 0;
    };

    const handleNavigationScroll = event => {
      const target =
        event.currentTarget === window
          ? window
          : (
              event.target?.nodeType === 1
                ? event.target
                : document
            );

      const currentY = getScrollPosition(target);
      const previousY = scrollPositions.has(target)
        ? scrollPositions.get(target)
        : currentY;

      const difference = currentY - previousY;

      if (currentY < 80 || difference < -2) {
        header.classList.remove("nav-hidden");
      } else if (difference > 3) {
        header.classList.add("nav-hidden");
      }

      scrollPositions.set(target, currentY);
    };

    window.addEventListener(
      "scroll",
      handleNavigationScroll,
      { passive: true }
    );

    document.addEventListener(
      "scroll",
      handleNavigationScroll,
      { passive: true, capture: true }
    );


    /* ==========================================================
       DROPDOWNS
    ========================================================== */

    let dropdownCloseTimer = null;

    const closeDropdowns = () => {
      clearTimeout(dropdownCloseTimer);

      mount.querySelectorAll(".site-nav-dropdown").forEach(dropdown => {
        dropdown.classList.remove("is-open");

        dropdown.querySelector(".site-nav-dropdown-trigger")
          ?.setAttribute("aria-expanded", "false");

        dropdown.querySelector(".site-nav-dropdown-menu")
          ?.setAttribute("aria-hidden", "true");
      });
    };

    const openDropdown = dropdown => {
      clearTimeout(dropdownCloseTimer);

      closeDropdowns();

      const button = dropdown.querySelector(".site-nav-dropdown-trigger");
      const menu = dropdown.querySelector(".site-nav-dropdown-menu");

      if (!button || !menu) return;

      dropdown.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
      menu.setAttribute("aria-hidden", "false");
    };

    const scheduleDropdownClose = () => {
      clearTimeout(dropdownCloseTimer);

      dropdownCloseTimer = setTimeout(() => {
        closeDropdowns();
      }, 180);
    };


    /* ==========================================================
       MOBILE DRAWER
    ========================================================== */

    const openDrawer = () => {
      closeDropdowns();

      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");

      drawer.setAttribute("aria-hidden", "false");
      menuButton.setAttribute("aria-expanded", "true");

      document.body.classList.add("site-nav-open");
    };

    const closeDrawer = () => {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");

      drawer.setAttribute("aria-hidden", "true");
      menuButton.setAttribute("aria-expanded", "false");

      document.body.classList.remove("site-nav-open");
    };


    /* ==========================================================
       DROPDOWN BUTTONS — HOVER / CLICK / KEYBOARD
    ========================================================== */

    mount.querySelectorAll(".site-nav-dropdown").forEach(dropdown => {
      const button = dropdown.querySelector(".site-nav-dropdown-trigger");
      const menu = dropdown.querySelector(".site-nav-dropdown-menu");

      if (!button || !menu) return;

      dropdown.addEventListener("mouseenter", () => {
        openDropdown(dropdown);
      });

      dropdown.addEventListener("mouseleave", scheduleDropdownClose);

      menu.addEventListener("mouseenter", () => {
        clearTimeout(dropdownCloseTimer);
      });

      menu.addEventListener("mouseleave", scheduleDropdownClose);

      button.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();

        if (dropdown.classList.contains("is-open")) {
          closeDropdowns();
        } else {
          openDropdown(dropdown);
        }
      });

      button.addEventListener("keydown", event => {
        if (event.key === "ArrowDown") {
          event.preventDefault();

          openDropdown(dropdown);

          requestAnimationFrame(() => {
            menu.querySelector("a")?.focus();
          });
        }
      });
    });


    /* ==========================================================
       GENERAL BUTTONS
    ========================================================== */

    menuButton.addEventListener("click", openDrawer);
    drawerClose.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);



    /* ==========================================================
       CLOSE DRAWER WHEN FOLLOWING A LINK
    ========================================================== */

    drawer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeDrawer);
    });


    /* ==========================================================
       CLOSE DROPDOWNS WHEN CLICKING OUTSIDE
    ========================================================== */

    document.addEventListener("click", event => {
      if (!header.contains(event.target)) {
        closeDropdowns();
      }
    });



  };


  /* ==========================================================
     LOAD NAVIGATION CONFIGURATION
  ========================================================== */

  fetch(configUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error("Navigation configuration unavailable");
      }

      return response.json();
    })
    .then(render)
    .catch(error => {
      console.error("Navigation could not be loaded:", error);

      mount.innerHTML = `
        <div class="site-nav-error">
          Navigation unavailable
        </div>
      `;
    });



})();
