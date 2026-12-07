import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";

/* Fade sections in as they scroll into view */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Variable-weight name: letters get bolder near the cursor */
export function FlexName({ text }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const letters = [...el.querySelectorAll("span")];
    let frame;
    const set = (x, y) => {
      letters.forEach((l) => {
        const r = l.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        const w = Math.round(Math.max(300, 900 - d * 3));
        l.style.fontVariationSettings = `"wght" ${w}`;
      });
    };
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => set(e.clientX, e.clientY));
    };
    const reset = () => letters.forEach((l) => (l.style.fontVariationSettings = ""));
    window.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <h1 className="flex-name" ref={ref} aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 45}ms` }}>
          {c === " " ? " " : c}
        </span>
      ))}
    </h1>
  );
}

/* Live banner playground: pick a theme, headline and CTA effect */
const themes = [
  { name: "Blue", bg: "#2c52b3", fg: "#ffffff", cta: "#fff867", ctaText: "#1d1e2c" },
  { name: "Red", bg: "#fb2f38", fg: "#ffffff", cta: "#1d1e2c", ctaText: "#ffffff" },
  { name: "Yellow", bg: "#fff867", fg: "#1d1e2c", cta: "#2c52b3", ctaText: "#ffffff" },
  { name: "Grey", bg: "#5a5b6d", fg: "#ffffff", cta: "#fb2f38", ctaText: "#ffffff" },
];
const headlines = ["Summer starts here", "Made for weekends", "Bold ideas, built fast"];
const effects = ["Sheen", "Pulse", "None"];

export function AdPlayground() {
  const [theme, setTheme] = useState(0);
  const [headline, setHeadline] = useState(0);
  const [effect, setEffect] = useState(0);
  const [run, setRun] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const t = themes[theme];
  const replay = useCallback(() => setRun((r) => r + 1), []);
  useEffect(replay, [theme, headline, replay]);

  const fx = effects[effect].toLowerCase();
  const code = {
    HTML: `<div id="creative" class="fx-${fx}">
  <p class="kicker">Frankie & Co.</p>
  <h1 class="headline">${headlines[headline]}</h1>
  <a class="cta" href="#">Shop now</a>
</div>`,
    CSS: `#creative {
  width: 300px; height: 250px;
  background: ${t.bg};
  color: ${t.fg};
}
.headline { animation: rise .6s .25s both; }
.cta {
  background: ${t.cta};
  color: ${t.ctaText};
  animation: rise .5s .6s both;
}${fx === "sheen" ? `
.fx-sheen .cta::after {
  animation: sheen 2.4s 1.2s infinite;
}` : fx === "pulse" ? `
.fx-pulse .cta {
  animation: rise .5s .6s both,
             pulse 2.4s 1.2s infinite;
}` : ""}
@keyframes rise {
  from { opacity: 0; transform: translateY(16px); }
}`,
    JS: `const creative = document.getElementById("creative");

// Open the landing page through the ad server's click tag
creative.addEventListener("click", () => {
  window.openLink("clickTag1");
});

// Replay: restart every animation
function replay() {
  creative.classList.remove("${"fx-" + fx}");
  void creative.offsetWidth;
  creative.classList.add("${"fx-" + fx}");
}`,
  };
  const [tab, setTab] = useState("HTML");
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code[tab]).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }).catch(() => {});
  };

  return (
    <div className="playground">
      <div className="pg-stage">
        <div className="pg-size">300 × 250</div>
        <div key={run} className={`ad fx-${effects[effect].toLowerCase()}`} style={{ "--bg": t.bg, "--fg": t.fg, "--cta": t.cta, "--cta-text": t.ctaText }}>
          <p className="ad-kicker">Frankie & Co.</p>
          <p className="ad-headline">{headlines[headline]}</p>
          <span className="ad-cta">Shop now</span>
        </div>
        <button className="pg-replay" onClick={replay}>↻ Replay</button>
      </div>
      <div className="pg-controls">
        <div className="pg-group">
          <p>Theme</p>
          <div className="swatches">
            {themes.map((th, i) => (
              <button key={th.name} aria-label={th.name} className={i === theme ? "on" : ""} style={{ background: th.bg }} onClick={() => setTheme(i)} />
            ))}
          </div>
        </div>
        <div className="pg-group">
          <p>Headline</p>
          <div className="pills">
            {headlines.map((h, i) => (
              <button key={h} className={i === headline ? "on" : ""} onClick={() => setHeadline(i)}>{h}</button>
            ))}
          </div>
        </div>
        <div className="pg-group">
          <p>CTA effect</p>
          <div className="pills">
            {effects.map((f, i) => (
              <button key={f} className={i === effect ? "on" : ""} onClick={() => setEffect(i)}>{f}</button>
            ))}
          </div>
        </div>
        <button className="code-toggle" onClick={() => setShowCode((s) => !s)}>{showCode ? "Hide code" : "View the code"} {"</>"}</button>
        {showCode && (
          <div className="code-box">
            <div className="code-tabs" role="tablist">
              {Object.keys(code).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{k}</button>
              ))}
              <button className="code-copy" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
            </div>
            <pre className="code"><code>{code[tab]}</code></pre>
          </div>
        )}
      </div>
    </div>
  );
}

/* Prompt → build demo: types a prompt, then plays the build log */
export function PromptDemo({ prompts }) {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState("");
  const [steps, setSteps] = useState(0);
  const boxRef = useRef(null);
  const started = useRef(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold: 0.3 });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    started.current = true;
    const { text, log } = prompts[active];
    setTyped("");
    setSteps(0);
    let i = 0;
    let s = 0;
    let stepTimer;
    const typer = setInterval(() => {
      i += 2;
      setTyped(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(typer);
        stepTimer = setInterval(() => {
          s += 1;
          setSteps(s);
          if (s >= log.length) clearInterval(stepTimer);
        }, 420);
      }
    }, 16);
    return () => {
      clearInterval(typer);
      clearInterval(stepTimer);
    };
  }, [active, visible, prompts]);

  const p = prompts[active];
  const done = typed.length >= p.text.length;
  return (
    <div className="prompt-demo" ref={boxRef}>
      <div className="pd-tabs" role="tablist">
        {prompts.map((pr, i) => (
          <button key={pr.label} role="tab" aria-selected={i === active} className={i === active ? "on" : ""} onClick={() => setActive(i)}>
            {pr.label}
          </button>
        ))}
      </div>
      <div className="pd-body">
        <div className="pd-prompt">
          <span className="pd-who">Me</span>
          <p>{typed}{!done && <span className="caret" />}</p>
        </div>
        <ol className="pd-log">
          {p.log.map((line, i) => (
            <li key={line} className={i < steps ? "show" : ""}>
              <span className={i === p.log.length - 1 && i < steps ? "tick final" : "tick"}>{i < steps - 1 || (i === p.log.length - 1 && i < steps) ? "✓" : "•"}</span>
              {line}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* Photo grid with a keyboard-friendly lightbox */
export function Gallery({ items, variant }) {
  const [open, setOpen] = useState(null);
  const close = () => setOpen(null);
  const step = useCallback((d) => setOpen((o) => (o + d + items.length) % items.length), [items.length]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <>
      <div className={variant ? `gallery ${variant}` : "gallery"}>
        {items.map((it, i) => (
          <button key={it.src} className={`g-item g-${i}`} onClick={() => setOpen(i)}>
            <img src={it.src} alt={it.title} loading="lazy" />
            <span className="g-caption"><strong>{it.title}</strong>{it.note}</span>
          </button>
        ))}
      </div>
      {open !== null && createPortal(
        <div className="lightbox" onClick={close} role="dialog" aria-modal="true">
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous">←</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={items[open].src} alt={items[open].title} />
            <figcaption><strong>{items[open].title}</strong> · {items[open].note}</figcaption>
          </figure>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next">→</button>
          <button className="lb-btn lb-close" onClick={close} aria-label="Close">×</button>
        </div>,
        document.body
      )}
    </>
  );
}

/* 3D render vs built: drag to fade from the SketchUp render to the real photo */
export function RenderCompare({ item }) {
  const [mix, setMix] = useState(0);
  const [dragged, setDragged] = useState(false);
  useEffect(() => {
    if (dragged) return;
    let t = 0;
    let frame;
    const loop = () => {
      t += 0.012;
      setMix(Math.round((Math.sin(t - Math.PI / 2) + 1) * 50));
      frame = requestAnimationFrame(loop);
    };
    const start = setTimeout(() => (frame = requestAnimationFrame(loop)), 800);
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(frame);
    };
  }, [dragged]);
  return (
    <figure className="compare">
      <div className="cmp-stage">
        <img src={item.render} alt={`${item.title} SketchUp render`} />
        <img src={item.built} alt={`${item.title} as built`} style={{ opacity: mix / 100 }} />
        <span className="cmp-badge" style={{ opacity: 1 - mix / 100 }}>3D render</span>
        <span className="cmp-badge cmp-built" style={{ opacity: mix / 100 }}>As built</span>
      </div>
      <div className="cmp-control">
        <span>Render</span>
        <input type="range" min="0" max="100" value={mix} aria-label={`Fade ${item.title} from render to built`}
          onChange={(e) => { setDragged(true); setMix(+e.target.value); }} onPointerDown={() => setDragged(true)} />
        <span>Built</span>
      </div>
      <figcaption>
        <h3>{item.title}</h3>
        <p className="cmp-where">{item.where}</p>
        <p>{item.note}</p>
      </figcaption>
    </figure>
  );
}
