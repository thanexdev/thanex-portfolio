// Fills the pages from assets/config.js and assets/samples.js. No need to edit for content changes.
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
  const list = (cls, items) => {
    const ul = el("ul", cls);
    items.forEach((t) => ul.append(el("li", null, t)));
    return ul;
  };
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), S);

  // Brand marks: Simple Icons (CC0). Bank, mail: Lucide (ISC). Robux: redrawn from the user's Robux icon (rounded hexagon ring, hexagon with square hole).
  const FILL = (d) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const STROKE = (inner) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  const ICONS = {
    discord: FILL("M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"),
    paypal: FILL("M15.607 4.653H8.941L6.645 19.251H1.82L4.862 0h7.995c3.754 0 6.375 2.294 6.473 5.513-.648-.478-2.105-.86-3.722-.86m6.57 5.546c0 3.41-3.01 6.853-6.958 6.853h-2.493L11.595 24H6.74l1.845-11.538h3.592c4.208 0 7.346-3.634 7.153-6.949a5.24 5.24 0 0 1 2.848 4.686M9.653 5.546h6.408c.907 0 1.942.222 2.363.541-.195 2.741-2.655 5.483-6.441 5.483H8.714Z"),
    bank: STROKE('<path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/>'),
    robux: '<svg viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="M9.23 2.00Q12.00 0.40 14.77 2.00L19.27 4.60Q22.05 6.20 22.05 9.40L22.05 14.60Q22.05 17.80 19.27 19.40L14.77 22.00Q12.00 23.60 9.23 22.00L4.73 19.40Q1.95 17.80 1.95 14.60L1.95 9.40Q1.95 6.20 4.73 4.60ZM9.92 3.90Q12.00 2.70 14.08 3.90L17.98 6.15Q20.05 7.35 20.05 9.75L20.05 14.25Q20.05 16.65 17.98 17.85L14.08 20.10Q12.00 21.300 9.92 20.10L6.02 17.85Q3.95 16.65 3.95 14.25L3.95 9.75Q3.95 7.35 6.02 6.15ZM10.09 6.10Q12.00 5.00 13.91 6.10L16.16 7.40Q18.06 8.50 18.06 10.70L18.06 13.30Q18.06 15.50 16.16 16.60L13.91 17.90Q12.00 19.00 10.09 17.90L7.84 16.60Q5.94 15.50 5.94 13.30L5.94 10.70Q5.94 8.50 7.84 7.40ZM10 10h4v4h-4Z"/></svg>',
    mail: STROKE('<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>'),
  };
  const icon = (name) => {
    const s = el("span", "icon");
    s.innerHTML = ICONS[name] || "";
    return s;
  };

  document.querySelectorAll("[data-text]").forEach((n) => { n.textContent = get(n.dataset.text) ?? ""; });
  document.querySelectorAll("[data-href=discord]").forEach((a) => { a.href = S.contact.discordInvite; a.prepend(icon("discord")); });
  document.querySelectorAll("[data-icon]").forEach((n) => n.prepend(icon(n.dataset.icon)));
  if ($("year")) $("year").textContent = "\u00a9 " + new Date().getFullYear() + " " + S.brand;

  // ToS page
  const tos = $("tos-body");
  if (tos) {
    $("tos-updated").textContent = S.tos.updatedLabel + " " + S.tos.updated;
    S.tos.sections.forEach((s) => {
      const sec = el("section");
      sec.append(el("h2", null, s.h));
      s.p.forEach((p) => sec.append(el("p", null, p)));
      tos.append(sec);
    });
    return;
  }

  // Luau syntax highlighter
  const words = (s) => new Set(s.split(" "));
  const KEYWORDS = words("local function end if then else elseif for in do while repeat until return break continue and or not nil true false export type typeof");
  const BUILTINS = words("game workspace script task Enum Instance Vector3 CFrame Color3 UDim2 math string table os pcall xpcall error require setmetatable typeof print warn");
  // Order matters: comments, long strings, quoted strings, interpolated strings, numbers, names.
  const TOKEN = /(--(?:\[(=*)\[[\s\S]*?(?:\]\2\]|$)|[^\n]*))|(\[(=*)\[[\s\S]*?(?:\]\4\]|$)|"(?:\\[\s\S]|[^"\\\n])*"?|'(?:\\[\s\S]|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b0[xX][\da-fA-F_]+|\b0[bB][01_]+|(?:\b\d[\d_]*(?:\.(?!\.)\d*)?|\.\d+)(?:[eE][+-]?\d+)?)|([A-Za-z_]\w*)/g;
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function highlight(src) {
    let out = "";
    let last = 0;
    let naming = false; // inside the name that follows `function`
    for (const m of src.matchAll(TOKEN)) {
      const [text, comment, , str, , num, name] = m;
      const end = m.index + text.length;
      let cls = comment ? "com" : str ? "str" : num ? "num" : "";
      if (name) {
        const before = src.slice(Math.max(0, m.index - 40), m.index).trimEnd();
        const after = src.slice(end, end + 40).trimStart();
        const field = before.endsWith(".") && !before.endsWith("..");
        const method = before.endsWith(":") && !before.endsWith("::");
        if (naming) {
          if (!/^[.:]/.test(after)) { cls = "fn"; naming = false; }
        } else if (method && /^[({"'`]/.test(after)) {
          cls = "call";
        } else if (!field && !method) {
          // `type` and `export` are only keywords when a name follows; `typeof(x)` is a call.
          const contextual = name === "type" || name === "export";
          const isCall = name === "typeof" && after.startsWith("(");
          if (KEYWORDS.has(name) && !isCall && (!contextual || /^\s+[A-Za-z_]/.test(src.slice(end, end + 40)))) {
            cls = "kw";
            if (name === "function") naming = /^\s+[A-Za-z_]/.test(src.slice(end, end + 40));
          } else if (BUILTINS.has(name)) {
            cls = "bi";
          }
        }
      }
      out += esc(src.slice(last, m.index)) + (cls ? `<span class="${cls}">${esc(text)}</span>` : esc(text));
      last = end;
    }
    return out + esc(src.slice(last));
  }

  // Hero, services, payments, steps
  $("chips").append(...S.hero.chips.map((c) => el("li", null, c)));
  const prices = S.services.items.map((s) => {
    const card = el("article", "card");
    const price = el("p", "price");
    const amount = el("strong");
    price.append(amount, el("span", null, s.robux));
    card.append(el("h3", null, s.name), price, list("points", s.points));
    $("services-grid").append(card);
    return [amount, s.price];
  });
  $("payment-methods").append(...S.payments.methods.map((m) => {
    const li = el("li");
    li.append(icon(m.icon), el("span", null, m.label));
    return li;
  }));
  S.process.steps.forEach((s) => {
    const li = el("li");
    li.append(el("h3", null, s.title), el("p", null, s.text));
    $("steps").append(li);
  });
  $("handle").textContent = S.contact.discordHandle;
  $("email").textContent = S.contact.email;
  $("email").href = "mailto:" + S.contact.email;

  // Currency switch: the saved choice, else EUR for a euro-area browser region.
  const EURO = words("AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK");
  const currencyButtons = document.querySelectorAll("[data-currency]");
  const setCurrency = (currency) => {
    prices.forEach(([node, price]) => { node.textContent = price[currency]; });
    currencyButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.currency === currency)));
  };
  currencyButtons.forEach((b) => b.addEventListener("click", () => {
    setCurrency(b.dataset.currency);
    try { localStorage.setItem("currency", b.dataset.currency); } catch {} // storage blocked: keep for this visit
  }));
  let saved;
  try { saved = localStorage.getItem("currency"); } catch {}
  const region = /-([a-z]{2})\b/i.exec(navigator.language)?.[1].toUpperCase();
  setCurrency(saved === "usd" || saved === "eur" ? saved : EURO.has(region) ? "eur" : "usd");

  // Code showcases
  const UI = S.editor;
  const MAX_LINES = 28;
  const animate = "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Watches the Output strip, not the whole editor, so the reveal is not over before it is on screen.
  const reveal = animate && new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("shown");
      obs.unobserve(e.target);
    });
  }, { threshold: 0.5 });

  function editor(sample) {
    const code = sample.code.replace(/\r\n?/g, "\n").replace(/\n+$/, "");
    const count = code.split("\n").length;
    const win = el("div", "editor");

    const bar = el("div", "tabbar");
    const copy = el("button", "btn btn-small", UI.copy);
    copy.type = "button";
    let timer;
    copy.addEventListener("click", async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(code); } catch { ok = false; }
      clearTimeout(timer);
      copy.textContent = ok ? UI.copied : UI.failed;
      copy.classList.toggle("copied", ok);
      timer = setTimeout(() => {
        copy.textContent = UI.copy;
        copy.classList.remove("copied");
      }, 1500);
    });
    bar.append(el("span", "tab", sample.file), copy);

    const clip = el("div", "clip");
    const view = el("div", "code");
    view.id = "code-" + sample.id;
    view.tabIndex = 0; // keyboard users can scroll long lines
    view.setAttribute("role", "region");
    view.setAttribute("aria-label", sample.file);
    const gutter = el("pre", "gutter", Array.from({ length: count }, (_, i) => i + 1).join("\n"));
    gutter.setAttribute("aria-hidden", "true");
    const pre = el("pre", "source");
    const codeEl = el("code");
    codeEl.innerHTML = highlight(code);
    pre.append(codeEl);
    view.append(gutter, pre);
    clip.append(view);
    win.append(bar, clip);

    if (count > MAX_LINES) {
      clip.classList.add("collapsed");
      const toggle = el("button", "btn btn-small expand", UI.expand);
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-controls", view.id);
      toggle.addEventListener("click", () => {
        const open = !clip.classList.toggle("collapsed");
        toggle.textContent = open ? UI.collapse : UI.expand;
        toggle.setAttribute("aria-expanded", String(open));
        if (!open) {
          view.scrollTop = 0;
          if (win.getBoundingClientRect().top < 0) win.scrollIntoView();
        }
      });
      win.append(toggle);
    }

    const output = el("div", "output" + (animate ? " animate" : ""));
    const lines = list("", sample.output);
    [...lines.children].forEach((li, i) => li.style.setProperty("--i", i));
    output.append(el("p", "output-title", UI.output), lines);
    win.append(output);
    if (animate) reveal.observe(output);
    return win;
  }

  // The first S.code.visible rows show; the rest stay in the list (keeps left/right alternation) but hidden until "more".
  const extra = [];
  (window.SAMPLES || []).forEach((sample, i) => {
    const row = el("article", "sample");
    const text = el("div", "explain");
    text.append(el("h3", null, sample.title), el("p", "tagline", sample.tagline), list("points", sample.points));
    row.append(text, editor(sample));
    if (i >= S.code.visible) { row.hidden = true; extra.push(row); }
    $("samples").append(row);
  });
  if (extra.length) {
    const more = el("button", "btn more-samples");
    more.type = "button";
    more.setAttribute("aria-expanded", "false");
    const label = (open) => (open ? S.code.less : S.code.more.replace("{n}", extra.length));
    more.textContent = label(false);
    more.addEventListener("click", () => {
      const open = more.getAttribute("aria-expanded") !== "true";
      extra.forEach((r) => { r.hidden = !open; });
      more.setAttribute("aria-expanded", String(open));
      more.textContent = label(open);
      if (!open) more.scrollIntoView({ block: "center" });
    });
    $("samples").after(more);
  }

  // Rows are built after load, so re-apply a #code style link.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
