(() => {
  if (window.__floatSearchNotes) return;
  window.__floatSearchNotes = true;

  const THEMES = ["yellow", "mint", "pink", "blue"];
  let host, root, layer, count = 0, z = 1, themeIdx = 0;

  const CSS = `
    :host { all: initial; }
    .note {
      position: fixed; display: flex; flex-direction: column; box-sizing: border-box;
      min-width: 260px; min-height: 180px; border-radius: 10px; overflow: hidden;
      box-shadow: 0 10px 30px rgba(0,0,0,.28), 0 2px 6px rgba(0,0,0,.18);
      border: 1px solid rgba(0,0,0,.15); font: 13px system-ui, -apple-system, Segoe UI, sans-serif;
      background: var(--body);
    }
    .yellow { --head:#f7dc4a; --body:#fff6b8; }
    .mint   { --head:#7fd8a6; --body:#d9f7e6; }
    .pink   { --head:#f5a3c0; --body:#fde1ec; }
    .blue   { --head:#86b9f2; --body:#dcebfc; }
    .head {
      display: flex; align-items: center; gap: 4px; padding: 6px 8px; background: var(--head);
      cursor: grab; user-select: none; touch-action: none; color: #2b2b2b; font-weight: 600;
    }
    .head:active { cursor: grabbing; }
    .title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    button {
      all: unset; cursor: pointer; width: 22px; height: 22px; line-height: 22px; text-align: center;
      border-radius: 5px; font-size: 16px; color: #2b2b2b;
    }
    button:hover { background: rgba(0,0,0,.14); }
    iframe { flex: 1; width: 100%; border: 0; background: var(--body); }
    .grip {
      position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none;
      background: linear-gradient(135deg, transparent 50%, rgba(0,0,0,.35) 50%, rgba(0,0,0,.35) 58%, transparent 58%, transparent 70%, rgba(0,0,0,.35) 70%, rgba(0,0,0,.35) 78%, transparent 78%);
    }
    .note.min { height: auto !important; min-height: 0; }
    .note.min iframe, .note.min .grip { display: none; }
  `;

  function ensureHost() {
    if (host && host.isConnected) return;
    host = document.createElement("div");
    host.style.cssText = "all:initial;position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647;";
    root = host.attachShadow({ mode: "closed" });
    root.innerHTML = "<style>" + CSS + "</style><div id='layer'></div>";
    layer = root.getElementById("layer");
    document.documentElement.appendChild(host);
  }

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function createNote(query) {
    ensureHost();
    const theme = THEMES[themeIdx++ % THEMES.length];
    const n = count++ % 8;
    const w = Math.min(400, window.innerWidth - 20);
    const h = Math.min(480, window.innerHeight - 20);

    const note = document.createElement("div");
    note.className = "note " + theme;
    note.style.left = Math.max(10, window.innerWidth - w - 30 - n * 28) + "px";
    note.style.top = 60 + n * 28 + "px";
    note.style.width = w + "px";
    note.style.height = h + "px";
    note.style.zIndex = ++z;

    note.innerHTML =
      "<div class='head'><span class='title'>🔍 Search note</span>" +
      "<button data-act='new' title='New note'>+</button>" +
      "<button data-act='min' title='Minimize'>–</button>" +
      "<button data-act='close' title='Close'>×</button></div>" +
      "<iframe></iframe><div class='grip'></div>";

    const iframe = note.querySelector("iframe");
    iframe.src =
      chrome.runtime.getURL("note.html") +
      "?q=" + encodeURIComponent(query || "") + "&t=" + theme;
    iframe.addEventListener("load", () => iframe.focus());

    note.addEventListener("pointerdown", () => { note.style.zIndex = ++z; });

    note.querySelector(".head").addEventListener("click", (e) => {
      const act = e.target.closest("button")?.dataset.act;
      if (act === "close") note.remove();
      else if (act === "min") note.classList.toggle("min");
      else if (act === "new") createNote("");
    });

    // Drag
    const head = note.querySelector(".head");
    head.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      e.preventDefault();
      head.setPointerCapture(e.pointerId);
      const r = note.getBoundingClientRect();
      const dx = e.clientX - r.left, dy = e.clientY - r.top;
      const move = (ev) => {
        note.style.left = clamp(ev.clientX - dx, -r.width + 90, window.innerWidth - 90) + "px";
        note.style.top = clamp(ev.clientY - dy, 0, window.innerHeight - 34) + "px";
      };
      const up = () => {
        head.removeEventListener("pointermove", move);
        head.removeEventListener("pointerup", up);
        head.removeEventListener("pointercancel", up);
      };
      head.addEventListener("pointermove", move);
      head.addEventListener("pointerup", up);
      head.addEventListener("pointercancel", up);
    });

    // Resize
    const grip = note.querySelector(".grip");
    grip.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      grip.setPointerCapture(e.pointerId);
      const r = note.getBoundingClientRect();
      const sx = e.clientX, sy = e.clientY;
      const move = (ev) => {
        note.style.width = Math.max(260, r.width + ev.clientX - sx) + "px";
        note.style.height = Math.max(180, r.height + ev.clientY - sy) + "px";
      };
      const up = () => {
        grip.removeEventListener("pointermove", move);
        grip.removeEventListener("pointerup", up);
        grip.removeEventListener("pointercancel", up);
      };
      grip.addEventListener("pointermove", move);
      grip.addEventListener("pointerup", up);
      grip.addEventListener("pointercancel", up);
    });

    layer.appendChild(note);
  }

  chrome.runtime.onMessage.addListener((msg) => {
    if (msg && msg.type === "NEW_NOTE") {
      const sel = (window.getSelection()?.toString() || "").trim().slice(0, 300);
      createNote(sel);
    }
  });
})();
