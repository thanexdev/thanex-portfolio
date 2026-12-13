// Fills the pages from assets/config.js. No need to edit this file for content changes.
(() => {
  const S = window.SITE;
  const BASE = document.body.dataset.base || ""; // "../" on /tos/
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), S);
  const robux = (n) => n.toLocaleString("en-US") + " R$";

  // Currency: saved choice, else EUR for euro-area browsers, else USD.
  const EURO_REGIONS = ["AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES"];
  const EURO_LANGS = ["de", "fr", "it", "es", "nl", "fi", "el", "et", "lv", "lt", "sk", "sl", "hr", "mt"];
  const detectCurrency = () => {
    try { const saved = localStorage.getItem("currency"); if (saved === "USD" || saved === "EUR") return saved; } catch { /* storage blocked */ }
    const [lang, region] = (navigator.language || "en-US").split("-");
    return (region ? EURO_REGIONS.includes(region.toUpperCase()) : EURO_LANGS.includes(lang.toLowerCase())) ? "EUR" : "USD";
  };
  let cur = detectCurrency();
  const money = (p, n = 1) => (cur === "EUR" ? "€" + (p.eur * n).toLocaleString("en-US") : "$" + (p.usd * n).toLocaleString("en-US"));

  document.querySelectorAll("[data-text]").forEach((n) => { n.textContent = get(n.dataset.text) ?? ""; });

  // Footer (both pages)
  const links = $("footer-links");
  if (links) {
    const add = (text, href, ext) => {
      const a = el("a", null, text);
      a.href = href;
      if (ext) { a.target = "_blank"; a.rel = "noopener"; }
      links.append(a);
    };
    add("Discord: " + S.contact.discordHandle, S.contact.discordInvite, true);
    add(S.contact.email, "mailto:" + S.contact.email);
    add("Terms of service", BASE + "tos/");
    add("© " + new Date().getFullYear() + " " + S.name, BASE || "./");
  }

  // ToS page
  const tos = $("tos-body");
  if (tos) {
    $("tos-updated").textContent = "Last updated " + S.tos.updated;
    S.tos.sections.forEach((s) => {
      const sec = el("section");
      sec.append(el("h2", null, s.h));
      s.p.forEach((p) => sec.append(el("p", null, p)));
      tos.append(sec);
    });
    return;
  }

  // Hero
  const h1 = $("hero-headline");
  S.hero.headline.forEach((line) => h1.append(el("span", null, line)));
  const board = $("artboard");
  S.hero.art.forEach((a, i) => {
    const box = el("div", "art" + (a.selected ? " selected" : ""));
    box.style.cssText = `left:${a.x}%;top:${a.y}%;width:${a.size}%;--rot:${a.rot || 0}deg;--delay:${-i * 1.3}s`;
    const img = el("img");
    img.src = a.src;
    img.alt = "";
    box.append(img);
    if (a.selected) {
      const sel = el("span", "sel");
      sel.innerHTML = "<i></i><i></i><i></i><i></i>";
      if (a.label) sel.append(el("b", null, a.label));
      box.append(sel);
    }
    board.append(box);
  });

  // Work: tabs with a sliding pill over one watermarked sheet. The sheet file is cut into cells (CSS
  // background) that pop in one after another when a tab is chosen; a click opens the whole sheet.
  const tabs = $("sheet-tabs");
  const stage = $("sheet-stage");
  const lightbox = $("lightbox");
  const lightboxImg = $("lightbox-img");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, reduceMotion ? 0 : ms));
  const noSave = (n) => {
    n.draggable = false;
    n.addEventListener("contextmenu", (e) => e.preventDefault());
    n.addEventListener("dragstart", (e) => e.preventDefault());
  };
  noSave(stage);
  noSave(lightboxImg);

  const pill = el("span", "tab-pill");
  tabs.append(pill);
  const tabBtns = [];
  const movePill = (b) => {
    pill.style.width = b.offsetWidth + "px";
    pill.style.transform = "translateX(" + b.offsetLeft + "px)";
  };

  let current = -1;
  let token = 0;
  async function showSheet(i) {
    if (i === current) return;
    const my = ++token;
    const first = current < 0;
    current = i;
    const s = S.sheets[i];
    tabBtns.forEach((b, j) => b.setAttribute("aria-selected", String(j === i)));
    movePill(tabBtns[i]);
    lightboxImg.src = s.src;
    lightboxImg.alt = s.title + " icon sheet";
    stage.setAttribute("aria-label", "Open the " + s.title + " sheet full screen");
    if (!first) { stage.classList.add("leaving"); await wait(160); if (my !== token) return; }
    // Load the sheet before the cells appear, so they pop in without flicker.
    stage.classList.add("loading");
    const img = new Image();
    img.src = s.src;
    try { await img.decode(); } catch { /* shown anyway */ }
    if (my !== token) return;
    stage.classList.remove("loading", "leaving");
    stage.style.aspectRatio = s.w + " / " + s.h;
    stage.textContent = "";
    for (let n = 0; n < s.count; n++) {
      const x = (n % s.cols) * s.cw;
      const y = Math.floor(n / s.cols) * s.ch;
      const c = el("i", "cell");
      c.style.cssText =
        `left:${(x / s.w) * 100}%;top:${(y / s.h) * 100}%;width:${(s.cw / s.w) * 100}%;height:${(s.ch / s.h) * 100}%;` +
        `background-image:url(${s.src});background-size:${(s.w / s.cw) * 100}% ${(s.h / s.ch) * 100}%;` +
        `background-position:${(x / (s.w - s.cw)) * 100}% ${(y / (s.h - s.ch)) * 100}%;--i:${n}`;
      stage.append(c);
    }
  }
  if (S.sheets.length) {
    S.sheets.forEach((s, i) => {
      const b = el("button", "tab");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.append(el("span", null, s.title));
      b.addEventListener("click", () => showSheet(i));
      tabs.append(b);
      tabBtns.push(b);
    });
    stage.addEventListener("click", () => lightbox.showModal());
    lightbox.addEventListener("click", () => lightbox.close());
    showSheet(0);
    requestAnimationFrame(() => tabs.classList.add("tabs-ready"));
    const place = () => movePill(tabBtns[current]);
    window.addEventListener("resize", place);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  }

  // Pricing
  const pg = $("price-grid");
  const select = $("f-package");
  function renderPrices() {
    const keep = select.value;
    pg.textContent = "";
    select.textContent = "";
    S.packages.forEach((p) => {
      const card = el("article", "price-card");
      card.append(el("h3", null, p.name), el("p", "tagline", p.tagline), el("p", "price-count", p.icons + " icons"));
      const price = el("div", "price");
      price.append(el("strong", null, money(p)), el("span", null, robux(p.robux)));
      const ul = el("ul", "features");
      p.features.forEach((f) => ul.append(el("li", null, f)));
      const btn = el("a", "btn " + (p.featured ? "btn-ink" : "btn-line"), "Choose " + p.name);
      btn.href = "#booking";
      btn.addEventListener("click", () => { select.value = p.id; update(); });
      card.append(price, ul, btn);
      pg.append(card);

      const opt = el("option", null, `${p.name} · ${p.icons} icons · ${money(p)}`);
      opt.value = p.id;
      select.append(opt);
    });
    const featured = S.packages.find((p) => p.featured);
    select.value = S.packages.some((p) => p.id === keep) ? keep : (featured ? featured.id : S.packages[0].id);
  }
  renderPrices();

  // Currency switch in the nav
  const curBtns = document.querySelectorAll("#cur button");
  const markCurrency = () => curBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cur === cur)));
  curBtns.forEach((b) => b.addEventListener("click", () => {
    cur = b.dataset.cur;
    try { localStorage.setItem("currency", cur); } catch { /* storage blocked */ }
    markCurrency();
    renderPrices();
    update();
  }));
  markCurrency();

  // Booking
  const steps = $("steps");
  S.booking.steps.forEach((s) => {
    const li = el("li");
    const body = el("div");
    body.append(el("h3", null, s.title), el("p", null, s.text));
    li.append(body);
    steps.append(li);
  });

  let qty = 1;
  const max = S.booking.maxQuantity;
  const pkg = () => S.packages.find((p) => p.id === select.value);
  function update() {
    const p = pkg();
    $("qty").textContent = qty;
    $("qty-minus").disabled = qty <= 1;
    $("qty-plus").disabled = qty >= max;
    $("total-main").textContent = money(p, qty);
    $("total-meta").textContent = `${robux(p.robux * qty)} · ${p.icons * qty} icons`;
  }
  $("qty-minus").addEventListener("click", () => { qty = Math.max(1, qty - 1); update(); });
  $("qty-plus").addEventListener("click", () => { qty = Math.min(max, qty + 1); update(); });
  select.addEventListener("change", update);
  update();

  const name = $("f-name");
  const tosBox = $("f-tos");
  const err = $("form-error");
  name.addEventListener("input", () => { name.removeAttribute("aria-invalid"); err.textContent = ""; });
  tosBox.addEventListener("change", () => { err.textContent = ""; });

  $("order").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!name.value.trim()) {
      name.setAttribute("aria-invalid", "true");
      err.textContent = "Enter your name or studio so I know who the order is from.";
      name.focus();
      return;
    }
    if (!tosBox.checked) {
      err.textContent = "Accept the terms of service to continue.";
      tosBox.focus();
      return;
    }
    const p = pkg();
    const text = [
      "Hi! I'd like to book a slot.",
      "Name: " + name.value.trim(),
      `Package: ${p.name} (${p.icons} icons) x ${qty}`,
      `Estimated total: ${money(p, qty)} / ${robux(p.robux * qty)}`,
      "I accept the terms of service.",
    ].join("\n");
    $("summary-text").value = text;
    $("summary").hidden = false;
    try { await navigator.clipboard.writeText(text); } catch { /* text stays visible to copy by hand */ }
    window.open(S.contact.discordInvite, "_blank", "noopener");
  });
})();
