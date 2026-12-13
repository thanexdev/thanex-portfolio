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

  document.querySelectorAll("[data-text]").forEach((n) => { n.textContent = get(n.dataset.text) ?? ""; });
  document.querySelectorAll("[data-href=discord]").forEach((a) => { a.href = S.contact.discordInvite; });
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
  $("payment-methods").append(...S.payments.methods.map((m) => el("li", null, m)));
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

  (window.SAMPLES || []).forEach((sample) => {
    const row = el("article", "sample");
    const text = el("div", "explain");
    text.append(el("h3", null, sample.title), el("p", "tagline", sample.tagline), list("points", sample.points));
    row.append(text, editor(sample));
    $("samples").append(row);
  });

  // Rows are built after load, so re-apply a #code style link.
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
