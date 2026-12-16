"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const SIZE = 64; // قطر الروبوت
const KEY = "assistant-pos";

// ─── الروبوت (SVG داخلي، من غير صور) ───
function Robot() {
  return (
    <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" className="bot-svg">
      <line x1="32" y1="5" x2="32" y2="13" stroke="#7d2407" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="5" r="3.5" fill="#f2d898" stroke="#7d2407" strokeWidth="2" />
      <rect x="9" y="13" width="46" height="36" rx="14" fill="#9a2f0a" />
      <rect x="2" y="26" width="7" height="12" rx="3.5" fill="#7d2407" />
      <rect x="55" y="26" width="7" height="12" rx="3.5" fill="#7d2407" />
      <rect x="14" y="19" width="36" height="24" rx="10" fill="#fdf6ef" />
      <g className="bot-eyes" fill="#1c1815">
        <ellipse cx="24" cy="30" rx="3.2" ry="4" />
        <ellipse cx="40" cy="30" rx="3.2" ry="4" />
      </g>
      <path d="M25 37 Q32 43 39 37" fill="none" stroke="#9a2f0a" strokeWidth="2.6" strokeLinecap="round" />
      <rect x="22" y="50" width="20" height="9" rx="4.5" fill="#f2d898" stroke="#7d2407" strokeWidth="2" />
    </svg>
  );
}

const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

export default function Assistant({ a }) {
  const [pos, setPos] = useState(null); // null = مكانه الافتراضي (CSS)
  const [open, setOpen] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [vp, setVp] = useState({ w: 0, h: 0 });
  const drag = useRef({ active: false, moved: false, dx: 0, dy: 0, sx: 0, sy: 0 });
  const box = useRef(null);

  const measure = useCallback(() => setVp({ w: window.innerWidth, h: window.innerHeight }), []);

  // مكان محفوظ + رسالة الترحيب بعد ثانية
  useEffect(() => {
    measure();
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "null");
      if (s && typeof s.x === "number") setPos({ x: s.x, y: s.y });
    } catch {}
    const t1 = setTimeout(() => setBubble(true), 1200);
    const t2 = setTimeout(() => setBubble(false), 10000);
    const onResize = () => {
      measure();
      setPos((p) => (p ? { x: clamp(p.x, 8, window.innerWidth - SIZE - 8), y: clamp(p.y, 8, window.innerHeight - SIZE - 8) } : p));
    };
    window.addEventListener("resize", onResize);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener("resize", onResize); };
  }, [measure]);

  // إغلاق النافذة بـ Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const rect = () => box.current.getBoundingClientRect();

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const r = rect();
    drag.current = { active: true, moved: false, dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d.active) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 6) return; // أقل من 6px = ضغطة مش سحب
    d.moved = true;
    setBubble(false);
    setPos({ x: clamp(e.clientX - d.dx, 8, window.innerWidth - SIZE - 8), y: clamp(e.clientY - d.dy, 8, window.innerHeight - SIZE - 8) });
  };
  const onUp = () => {
    const d = drag.current;
    d.active = false;
    if (d.moved) {
      const r = rect();
      try { localStorage.setItem(KEY, JSON.stringify({ x: Math.round(r.left), y: Math.round(r.top) })); } catch {}
    }
  };
  const onClick = () => {
    if (drag.current.moved) { drag.current.moved = false; return; } // ده كان سحب
    setBubble(false);
    setOpen((o) => !o);
  };

  // مكان النافذة والفقاعة بالنسبة للروبوت (أعلى/أسفل ويمين/يسار حسب مكانه على الشاشة)
  const cur = pos || (vp.w ? { x: document.documentElement.dir === "rtl" ? 16 : vp.w - SIZE - 16, y: vp.h - SIZE - 16 } : { x: 0, y: 0 });
  const below = cur.y + SIZE / 2 < vp.h / 2;
  const panelW = Math.min(320, vp.w - 24);
  const panelLeft = clamp(cur.x + SIZE / 2 - panelW / 2, 12, Math.max(12, vp.w - panelW - 12));
  const alignRight = cur.x + SIZE / 2 > vp.w / 2;

  const style = pos ? { left: pos.x, top: pos.y, right: "auto", bottom: "auto" } : undefined;

  return (
    <div ref={box} className={`bot ${below ? "below" : "above"} ${alignRight ? "to-left" : "to-right"}`} style={style}>
      {open ? (
        <div className="bot-panel" role="dialog" aria-label={a.title} style={{ width: panelW, left: panelLeft - cur.x }}>
          <div className="bot-head">
            <div>
              <strong>{a.title}</strong>
              <p>{a.intro}</p>
            </div>
            <button type="button" className="bot-x" onClick={() => setOpen(false)} aria-label={a.closeLabel}>✕</button>
          </div>
          <ul>
            {a.options.map((o, i) => (
              <li key={i}>
                <a href={o.href} onClick={() => setOpen(false)}>
                  <span>{o.label}</span>
                  <i aria-hidden="true">›</i>
                </a>
              </li>
            ))}
          </ul>
          {a.dragHint ? <small className="bot-hint">{a.dragHint}</small> : null}
        </div>
      ) : null}

      {bubble && !open ? <div className="bot-bubble" role="status">{a.greeting}</div> : null}

      <button
        type="button"
        className="bot-btn"
        aria-label={a.openLabel}
        aria-expanded={open}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClick={onClick}
      >
        <Robot />
      </button>
    </div>
  );
}
