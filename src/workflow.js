/* AI workflow graphics: the Studio MCP pipeline and the before/after wins */

const B = "var(--blue)";
const Y = "var(--yellow)";
const R = "var(--red)";
const K = "var(--ink)";
const W = "#fff";
const L = "var(--line)";

/* Small illustrations, one per pipeline step (viewBox 120×90) */
const icons = {
  brief: (
    <>
      <rect x="14" y="16" width="56" height="62" rx="6" fill={W} stroke={K} strokeWidth="2.5" />
      <rect x="23" y="28" width="30" height="4" rx="2" fill={K} />
      <rect x="23" y="38" width="38" height="3" rx="1.5" fill={L} />
      <rect x="23" y="46" width="34" height="3" rx="1.5" fill={L} />
      <rect x="23" y="54" width="26" height="3" rx="1.5" fill={L} />
      <g className="ic-pop">
        <path d="M60 30h44a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H78l-10 8v-8h-8a6 6 0 0 1-6-6V36a6 6 0 0 1 6-6z" fill={B} />
        <circle cx="71" cy="46" r="3" fill={W} />
        <circle cx="82" cy="46" r="3" fill={W} />
        <circle cx="93" cy="46" r="3" fill={W} />
      </g>
    </>
  ),
  brand: (
    <>
      <rect x="12" y="20" width="52" height="52" rx="8" fill={W} stroke={K} strokeWidth="2.5" />
      <text x="38" y="56" textAnchor="middle" fontSize="28" fontWeight="700" fill={K} fontFamily="var(--flex)">Aa</text>
      <g className="ic-stagger">
        <circle cx="82" cy="28" r="10" fill={R} />
        <circle cx="100" cy="46" r="10" fill={Y} stroke={K} strokeWidth="1.5" />
        <circle cx="82" cy="64" r="10" fill={B} />
      </g>
    </>
  ),
  build: (
    <>
      <rect x="10" y="14" width="100" height="22" rx="3" fill={B} className="ic-s1" />
      <rect x="10" y="42" width="26" height="40" rx="3" fill={Y} stroke={K} strokeWidth="1.5" className="ic-s2" />
      <rect x="42" y="42" width="38" height="30" rx="3" fill={R} className="ic-s3" />
      <rect x="86" y="42" width="24" height="40" rx="3" fill={K} className="ic-s4" />
      <rect x="42" y="77" width="38" height="5" rx="2" fill={B} className="ic-s5" />
    </>
  ),
  check: (
    <>
      <rect x="14" y="14" width="64" height="54" rx="5" fill={W} stroke={K} strokeWidth="2.5" />
      <rect x="22" y="22" width="48" height="24" rx="3" fill={L} />
      <rect x="22" y="52" width="22" height="8" rx="4" fill={R} />
      <circle cx="84" cy="58" r="20" fill="#2fb36d" className="ic-pop" />
      <path d="M74 58l7 7 13-14" fill="none" stroke={W} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="ic-draw" />
    </>
  ),
  share: (
    <>
      <rect x="10" y="22" width="62" height="48" rx="6" fill={K} />
      <circle cx="19" cy="31" r="2.5" fill={R} />
      <circle cx="27" cy="31" r="2.5" fill={Y} />
      <rect x="18" y="40" width="46" height="22" rx="3" fill={B} />
      <g className="ic-pop">
        <path d="M78 14h28a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6h-6l-8 7v-7H78a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill={Y} stroke={K} strokeWidth="2" />
        <path d="M84 28l5 5 10-10" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M80 66h22m-7-7l7 7-7 7" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="ic-nudge" />
    </>
  ),
};

export function FlowGraphic({ steps }) {
  return (
    <ol className="flowg">
      {steps.map((s, i) => (
        <li key={s.step} title={s.body} style={{ "--i": i }}>
          <div className="flowg-tile">
            <span className="flowg-num">{i + 1}</span>
            <svg viewBox="0 0 120 90" aria-hidden="true">{icons[s.icon]}</svg>
          </div>
          <h3>{s.step}</h3>
          <p>{s.short}</p>
        </li>
      ))}
    </ol>
  );
}

/* Mini visuals for each win */
function WinVisual({ kind }) {
  if (kind === "sizes")
    return (
      <svg viewBox="0 0 220 90" aria-hidden="true">
        {[[4, 6, 34, 10], [4, 22, 14, 30], [22, 22, 16, 30], [4, 58, 34, 6], [4, 70, 22, 16], [30, 70, 8, 16]].map(([x, y, w, h], i) => (
          <rect key={i} x={x} y={y} width={w} height={h} rx="1.5" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1.5" />
        ))}
        <path d="M62 45h50m-9-8l9 8-9 8" fill="none" stroke={Y} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="134" y="16" width="52" height="60" rx="5" fill={Y} />
        <rect x="143" y="28" width="26" height="4" rx="2" fill={K} />
        <rect x="143" y="38" width="34" height="3" rx="1.5" fill={K} opacity=".35" />
        <rect x="143" y="46" width="30" height="3" rx="1.5" fill={K} opacity=".35" />
        <rect x="143" y="54" width="22" height="3" rx="1.5" fill={K} opacity=".35" />
      </svg>
    );
  if (kind === "time")
    return (
      <svg viewBox="0 0 220 90" aria-hidden="true">
        <circle cx="38" cy="45" r="30" fill="none" stroke={K} strokeWidth="3" />
        <path d="M38 45V24M38 45l14 8" stroke={K} strokeWidth="3" strokeLinecap="round" />
        <path d="M38 15a30 30 0 0 1 26 45" fill="none" stroke={R} strokeWidth="6" strokeLinecap="round" />
        <path d="M84 45h40m-9-8l9 8-9 8" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M142 24h58a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6h-30l-12 10V60h-16a6 6 0 0 1-6-6V30a6 6 0 0 1 6-6z" fill={B} />
        <rect x="150" y="36" width="40" height="4" rx="2" fill={W} />
        <rect x="150" y="45" width="26" height="4" rx="2" fill={W} opacity=".6" />
      </svg>
    );
  if (kind === "template")
    return (
      <svg viewBox="0 0 220 90" aria-hidden="true">
        <rect x="8" y="14" width="44" height="62" rx="5" fill={B} />
        <rect x="16" y="24" width="28" height="22" rx="2" fill="rgba(255,255,255,.3)" />
        <rect x="16" y="54" width="20" height="6" rx="3" fill={Y} />
        <path d="M66 45h34m-9-8l9 8-9 8" fill="none" stroke={K} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${116 + i * 32} ${14 + i * 4})`} className="win-clone" style={{ "--d": `${i * 0.25}s` }}>
            <rect width="40" height="56" rx="5" fill={W} stroke={K} strokeWidth="2" />
            <rect x="7" y="9" width="26" height="18" rx="2" fill={[R, Y, B][i]} />
            <rect x="7" y="35" width="18" height="5" rx="2.5" fill={K} />
          </g>
        ))}
      </svg>
    );
  return (
    <div className="win-split">
      <div>
        <span>Before</span>
        <div className="bar"><i style={{ width: "78%" }} className="prod" /><i style={{ width: "22%" }} className="craft" /></div>
      </div>
      <div>
        <span>Now</span>
        <div className="bar"><i style={{ width: "30%" }} className="prod" /><i style={{ width: "70%" }} className="craft" /></div>
      </div>
      <p className="win-legend"><b className="prod" />Production <b className="craft" />Ideas, builds, clients</p>
    </div>
  );
}

export function WinsGraphic({ wins }) {
  return (
    <div className="winsg">
      {wins.map((w) => (
        <article key={w.title} className={`winsg-${w.kind}`} title={w.body}>
          <div className="winsg-vis"><WinVisual kind={w.kind} /></div>
          <h3>{w.title}</h3>
          {w.kind !== "split" && (
            <p className="winsg-ft"><s>{w.from}</s><span>→</span><strong>{w.to}</strong></p>
          )}
        </article>
      ))}
    </div>
  );
}
