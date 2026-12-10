/*
  Accordeon: één paneel open, filter op categorie, links naar een paneel (#naam),
  horizontaal scrollen op desktop en klik-om-te-scrollen in de tekst.
*/
const ALL = "all";
const MOBILE_QUERY = "(width <= 640px)";
const PANEL_TRANSITION_MS = 500; // gelijk aan --duration-panel

const root = document.documentElement;
const accordion = document.querySelector(".js-accordion");

if (accordion && root.classList.contains("-enhanced")) {
  initAccordion(accordion);
}

function initAccordion(accordion) {
  const panels = [...accordion.querySelectorAll(".js-panel")];
  const filter = document.querySelector(".js-filter");
  const filterButtons = [...document.querySelectorAll(".js-filter-btn")];
  const filterStatus = document.querySelector(".js-filter-status");
  const scrollPrev = document.querySelector(".js-scroll-prev");
  const scrollNext = document.querySelector(".js-scroll-next");
  const mobile = window.matchMedia(MOBILE_QUERY);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;

  const behavior = () => (reducedMotion.matches ? "auto" : "smooth");
  const toggleOf = (panel) => panel.querySelector(".js-panel-toggle");
  const contentOf = (panel) => panel.querySelector(".js-panel-content");
  const visiblePanels = () => panels.filter((panel) => !panel.hidden);
  const isContact = (panel) => panel.classList.contains("-contact");
  const categoriesOf = (panel) => (panel.dataset.categories || "").split(" ").filter(Boolean);

  /* Paneel openen */

  function open(index, { scroll = false } = {}) {
    current = index;
    const visible = visiblePanels();

    accordion.style.setProperty("--visible-count", visible.length);
    visible.forEach((panel, position) => panel.style.setProperty("--visible-index", position));

    panels.forEach((panel, i) => {
      const isOpen = i === index;
      panel.classList.toggle("-open", isOpen);
      toggleOf(panel).setAttribute("aria-expanded", String(isOpen));
    });

    if (mobile.matches) {
      if (scroll) {
        setTimeout(() => panels[index].scrollIntoView({ behavior: behavior(), block: "start" }), 60);
      }
    } else {
      scrollPanelIntoView(panels[index], visible);
    }

    updateAllContentScroll();
    setTimeout(() => {
      updateScrollButtons();
      updateAllContentScroll();
    }, PANEL_TRANSITION_MS + 60);
  }

  // --panel-open-min is een CSS-berekening (bijv. max(56rem, 45vw)): meet hem in pixels.
  function measureOpenMin() {
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;visibility:hidden;width:var(--panel-open-min)";
    document.body.append(probe);
    const width = probe.getBoundingClientRect().width;
    probe.remove();
    return width || 560;
  }

  // Berekent waar het paneel na de animatie staat en scrolt alleen als het (deels) buiten beeld valt.
  function scrollPanelIntoView(panel, visible) {
    const heading = panel.querySelector(".c-panel__heading");
    const panelWidth = heading.getBoundingClientRect().width || 64;
    const openMin = measureOpenMin();
    const viewport = window.innerWidth;
    const count = visible.length;

    const total = Math.max(viewport, (count + 1) * panelWidth + openMin);
    const openWidth = total - (count - 1) * panelWidth;
    const left = visible.indexOf(panel) * panelWidth;
    const right = left + openWidth;
    const scrollLeft = root.scrollLeft;

    let target = scrollLeft;
    if (left < scrollLeft) target = left;
    else if (right > scrollLeft + viewport) target = right - viewport;

    if (target !== scrollLeft) window.scrollTo({ left: target, behavior: behavior() });
  }

  /* Filter */

  function matches(panel, category) {
    return category === ALL || isContact(panel) || categoriesOf(panel).includes(category);
  }

  function setPressed(category) {
    filterButtons.forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.filter === category))
    );
  }

  function announceFilter(category) {
    if (!filterStatus) return;
    const count = panels.filter((panel) => !panel.hidden && !isContact(panel)).length;
    const noun = count === 1 ? "project" : "projecten";
    const button = filterButtons.find((item) => item.dataset.filter === category);
    filterStatus.textContent =
      category === ALL ? `Alle ${count} ${noun}` : `${count} ${noun} in ${button?.textContent.trim()}`;
  }

  function applyFilter(category) {
    panels.forEach((panel) => {
      panel.hidden = !matches(panel, category);
    });
    setPressed(category);
    announceFilter(category);

    let index = current;
    if (category !== ALL || panels[current].hidden) {
      // Open het eerste project in deze categorie, anders het eerste zichtbare paneel
      index = panels.findIndex((panel) => !panel.hidden && !isContact(panel));
      if (index < 0) index = panels.findIndex((panel) => !panel.hidden);
    }
    open(index, { scroll: true });
  }

  /* Alles dicht (alleen op mobiel) */

  function closeAll() {
    panels.forEach((panel) => {
      panel.classList.remove("-open");
      toggleOf(panel).setAttribute("aria-expanded", "false");
    });
  }

  function clearHash() {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  /* Links naar een paneel (#naam) binnen de pagina, bijv. het logo (#contact) */

  function indexFromHash() {
    let id = decodeURIComponent(window.location.hash.slice(1));
    if (id === "home") id = "contact"; // oude link uit het prototype
    return panels.findIndex((panel) => panel.id === id);
  }

  function openFromHash(event) {
    const index = indexFromHash();
    if (index >= 0 && panels[index].hidden) {
      panels.forEach((panel) => {
        panel.hidden = false;
      });
      setPressed(ALL);
    }
    if (index >= 0 && index === current && event && panels[index].classList.contains("-open")) return;
    open(index < 0 ? 0 : index, { scroll: Boolean(event) });
  }

  /* Klik-om-te-scrollen in de tekst (desktop) */

  function updateContentScroll(content) {
    const remaining = content.scrollHeight - content.clientHeight - content.scrollTop;
    content.classList.toggle("-can-scroll-down", remaining > 4);
    content.classList.toggle("-can-scroll-up", content.scrollTop > 4);

    // Scrollbare tekst moet met het toetsenbord bereikbaar zijn (Safari doet dat niet vanzelf)
    const scrollable = !mobile.matches && content.scrollHeight > content.clientHeight + 1;
    if (scrollable) content.setAttribute("tabindex", "0");
    else content.removeAttribute("tabindex");
  }

  function updateAllContentScroll() {
    panels.forEach((panel) => updateContentScroll(contentOf(panel)));
  }

  function onContentClick(event) {
    if (mobile.matches) return;
    const content = event.target.closest(".js-panel-content");
    if (!content || event.target.closest("a, button, .js-carousel")) return;
    if (window.getSelection()?.toString()) return; // tekst selecteren mag

    const down = content.classList.contains("-can-scroll-down");
    const up = content.classList.contains("-can-scroll-up");
    const rect = content.getBoundingClientRect();
    const upperHalf = event.clientY < rect.top + rect.height / 2;

    let direction = 0;
    if (down && (!up || !upperHalf)) direction = 1;
    else if (up && (!down || upperHalf)) direction = -1;

    if (direction) {
      content.scrollBy({ top: direction * Math.round(content.clientHeight * 0.7), behavior: behavior() });
    }
  }

  function onPointerMove(event) {
    const content = event.target.closest?.(".js-panel-content");
    if (!content) return;
    const rect = content.getBoundingClientRect();
    content.classList.toggle("-pointer-upper", event.clientY < rect.top + rect.height / 2);
  }

  /* Horizontaal scrollen (desktop) */

  function updateScrollButtons() {
    if (!scrollPrev || !scrollNext) return;
    const max = root.scrollWidth - window.innerWidth;
    scrollPrev.classList.toggle("-visible", !mobile.matches && root.scrollLeft > 2);
    scrollNext.classList.toggle("-visible", !mobile.matches && root.scrollLeft < max - 2);
  }

  function scrollByPage(direction) {
    window.scrollBy({ left: direction * Math.round(window.innerWidth * 0.6), behavior: behavior() });
  }

  // Verticaal scrollwiel → horizontaal scrollen, behalve boven tekst die zelf kan scrollen
  function onWheel(event) {
    if (mobile.matches || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const content = event.target.closest?.(".js-panel-content");
    if (content && content.scrollHeight > content.clientHeight + 1) return;
    if (root.scrollWidth <= window.innerWidth) return;
    event.preventDefault();
    window.scrollBy({ left: event.deltaY });
  }

  /* Koppelen */

  panels.forEach((panel, index) => {
    toggleOf(panel).addEventListener("click", () => {
      clearHash();
      // Mobiel: een open project klik je weer dicht. Desktop: er blijft altijd één open.
      if (mobile.matches && panel.classList.contains("-open")) {
        closeAll();
        return;
      }
      open(index, { scroll: true });
    });
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => applyFilter(button.dataset.filter));
  });

  scrollPrev?.addEventListener("click", () => scrollByPage(-1));
  scrollNext?.addEventListener("click", () => scrollByPage(1));

  document.addEventListener("click", onContentClick);
  document.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener(
    "scroll",
    (event) => {
      if (event.target.classList?.contains("js-panel-content")) updateContentScroll(event.target);
    },
    true
  );
  window.addEventListener("scroll", updateScrollButtons, { passive: true });
  window.addEventListener("resize", () => {
    updateAllContentScroll();
    updateScrollButtons();
  });
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("hashchange", openFromHash);
  mobile.addEventListener("change", () => open(current));

  if (filter) filter.hidden = false;
  if (scrollPrev) scrollPrev.hidden = false;
  if (scrollNext) scrollNext.hidden = false;

  /*
    Altijd beginnen bij contact, ook als er nog een #naam in het adres staat (Safari vult
    bij het typen vaak een eerder bezocht adres mét #naam aan) en ook als de browser de
    oude scrollpositie wil terugzetten (bij herladen, of bij terug/vooruit uit de cache).
  */
  let userScrolled = false;
  const markUserScroll = () => {
    userScrolled = true;
  };
  ["wheel", "pointerdown", "keydown", "touchstart"].forEach((type) =>
    window.addEventListener(type, markUserScroll, { once: true, passive: true })
  );

  function startAtContact() {
    clearHash();
    panels.forEach((panel) => {
      panel.hidden = false;
    });
    setPressed(ALL);
    open(0);
    window.scrollTo(0, 0);
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  startAtContact();

  // Zet de browser na het laden toch nog een oude positie terug, dan weer naar het begin,
  // tenzij de bezoeker zelf al aan het scrollen is.
  window.addEventListener("load", () => {
    if (!userScrolled) window.scrollTo(0, 0);
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) startAtContact();
  });
}
