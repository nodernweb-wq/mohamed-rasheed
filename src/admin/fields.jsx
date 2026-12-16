"use client";
import { useEffect, useRef, useState } from "react";
import { uploadFile, youtubeToEmbed } from "./api";

const T = (v) => ({ en: "", ar: "", ...(v && typeof v === "object" ? v : {}) });

function Label({ children, hint }) {
  return (
    <div className="lbl">
      <span>{children}</span>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

// ─── نص بلغتين ───
function TField({ f, value, onChange }) {
  const v = T(value);
  const Tag = f.multiline ? "textarea" : "input";
  const rows = f.tall ? 9 : 4;
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      <div className="bi">
        <label><b>EN</b><Tag dir="ltr" lang="en" rows={rows} value={v.en} onChange={(e) => onChange({ ...v, en: e.target.value })} /></label>
        <label><b>ع</b><Tag dir="rtl" lang="ar" rows={rows} value={v.ar} onChange={(e) => onChange({ ...v, ar: e.target.value })} /></label>
      </div>
    </div>
  );
}

// ─── قائمة نصوص بلغتين (سطر لكل عنصر، أو فقرات) ───
const join = (arr, blocks) => (arr || []).join(blocks ? "\n\n" : "\n");
const parse = (s, blocks) => (blocks ? s.split(/\n\s*\n/) : s.split("\n")).map((x) => x.trim()).filter(Boolean);

function TListField({ f, value, onChange }) {
  const v = { en: [], ar: [], ...(value || {}) };
  const [raw, setRaw] = useState({ en: join(v.en, f.blocks), ar: join(v.ar, f.blocks) });
  useEffect(() => {
    for (const l of ["en", "ar"]) {
      if (JSON.stringify(parse(raw[l], f.blocks)) !== JSON.stringify(v[l] || [])) setRaw((r) => ({ ...r, [l]: join(v[l], f.blocks) }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(v)]);
  const set = (l, s) => {
    setRaw((r) => ({ ...r, [l]: s }));
    onChange({ ...v, [l]: parse(s, f.blocks) });
  };
  const rows = f.blocks ? 10 : 6;
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      <div className="bi">
        <label><b>EN</b><textarea dir="ltr" lang="en" rows={rows} value={raw.en} onChange={(e) => set("en", e.target.value)} /></label>
        <label><b>ع</b><textarea dir="rtl" lang="ar" rows={rows} value={raw.ar} onChange={(e) => set("ar", e.target.value)} /></label>
      </div>
    </div>
  );
}

// ─── زر رفع + progress ───
function Uploader({ kind, label, onDone }) {
  const ref = useRef(null);
  const [state, setState] = useState({ busy: false, pct: 0, err: "" });
  const pick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setState({ busy: true, pct: 0, err: "" });
    try {
      const r = await uploadFile(file, kind, (pct) => setState((s) => ({ ...s, pct })));
      onDone(r);
      setState({ busy: false, pct: 0, err: "" });
    } catch (err) {
      setState({ busy: false, pct: 0, err: err.message });
    }
  };
  return (
    <div className="uploader">
      <input ref={ref} type="file" hidden accept={kind === "video" ? "video/mp4,video/webm,video/quicktime" : "image/jpeg,image/png,image/webp,image/avif,image/gif"} onChange={pick} />
      <button type="button" className="btn" disabled={state.busy} onClick={() => ref.current?.click()}>
        {state.busy ? `جاري الرفع… ${state.pct}%` : label}
      </button>
      {state.busy ? <div className="bar"><i style={{ width: `${state.pct}%` }} /></div> : null}
      {state.err ? <p className="err">{state.err}</p> : null}
    </div>
  );
}

// ─── صورة (src + width + height + alt) ───
function ImageField({ f, value, onChange }) {
  const v = { src: "", width: 0, height: 0, alt: { en: "", ar: "" }, ...(value || {}) };
  return (
    <div className="field img-field">
      <Label hint={f.hint}>{f.label}</Label>
      <div className="img-row">
        <div className="thumb">{v.src ? <img src={v.src} alt="" /> : <span>لا توجد صورة</span>}</div>
        <div className="img-side">
          <Uploader kind="image" label={v.src ? "تغيير الصورة" : "رفع صورة"} onDone={(r) => onChange({ ...v, src: r.url, width: r.width, height: r.height })} />
          {v.width ? <small className="dim" dir="ltr">{v.width} × {v.height} px</small> : null}
        </div>
      </div>
      <TField f={{ label: "وصف الصورة (Alt) — مهم للـ SEO", hint: "" }} value={v.alt} onChange={(alt) => onChange({ ...v, alt })} />
    </div>
  );
}

// ─── رابط صورة فقط ───
function UrlField({ f, value, onChange }) {
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      <div className="img-row">
        <div className="thumb">{value ? <img src={value} alt="" /> : <span>لا توجد صورة</span>}</div>
        <div className="img-side">
          <Uploader kind="image" label={value ? "تغيير الصورة" : "رفع صورة"} onDone={(r) => onChange(r.url)} />
        </div>
      </div>
    </div>
  );
}

function VideoField({ f, value, onChange }) {
  return (
    <div className="field">
      <Label hint={f.hint}>{f.label}</Label>
      {value ? <video className="vid" src={value} controls preload="metadata" /> : null}
      <Uploader kind="video" label={value ? "تغيير الفيديو" : "رفع فيديو"} onDone={(r) => onChange(r.url)} />
    </div>
  );
}

function SimpleField({ f, value, onChange }) {
  if (f.type === "select") {
    return (
      <div className="field"><Label hint={f.hint}>{f.label}</Label>
        <select value={value ?? ""} onChange={(e) => onChange(e.target.value)}>{f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>
      </div>
    );
  }
  if (f.type === "bool") {
    return (
      <div className="field"><label className="chk big"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} /> {f.label}</label>{f.hint ? <small className="hint">{f.hint}</small> : null}</div>
    );
  }
  if (f.type === "yt") {
    return (
      <div className="field"><Label hint={f.hint}>{f.label}</Label>
        <input dir="ltr" placeholder="https://www.youtube.com/watch?v=..." value={value ?? ""} onChange={(e) => onChange(youtubeToEmbed(e.target.value))} />
        <small className="hint">الصق رابط الفيديو العادي وهيتحوّل تلقائياً</small>
      </div>
    );
  }
  return (
    <div className="field"><Label hint={f.hint}>{f.label}</Label>
      <input dir="ltr" inputMode={f.type === "number" ? "numeric" : undefined} value={value ?? ""} onChange={(e) => onChange(f.type === "number" ? Number(e.target.value) : e.target.value)} />
    </div>
  );
}

function CatsField({ f, value, onChange, ctx }) {
  const filters = (ctx.root.courses?.filters || []).filter((x) => x.id !== "all");
  const cur = value || [];
  return (
    <div className="field"><Label hint={f.hint}>{f.label}</Label>
      <div className="checks">
        {filters.map((c) => (
          <label key={c.id}><input type="checkbox" checked={cur.includes(c.id)} onChange={(e) => onChange(e.target.checked ? [...cur, c.id] : cur.filter((x) => x !== c.id))} /> {c.label?.ar || c.label?.en}</label>
        ))}
      </div>
    </div>
  );
}

// ─── قائمة عناصر ───
function ListField({ f, value, onChange, ctx }) {
  const items = value || [];
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= items.length) return;
    if (f.fixedFirst && (i === 0 || j === 0)) return;
    const a = [...items];
    [a[i], a[j]] = [a[j], a[i]];
    onChange(a);
  };
  return (
    <div className="field list">
      <Label hint={f.hint}>{f.label}</Label>
      {items.map((it, i) => {
        const locked = f.fixedFirst && i === 0;
        return (
          <details key={it.id || i} className="item" open={f.open}>
            <summary>
              <span className="n">{i + 1}</span>
              <span className="ttl">{f.itemTitle?.(it) || `عنصر ${i + 1}`}</span>
              {!f.fixed && !locked ? (
                <span className="ops" onClick={(e) => e.preventDefault()}>
                  <button type="button" aria-label="لأعلى" onClick={() => move(i, -1)}>▲</button>
                  <button type="button" aria-label="لأسفل" onClick={() => move(i, 1)}>▼</button>
                  <button type="button" className="del" aria-label="حذف" onClick={() => confirm("متأكد من الحذف؟") && onChange(items.filter((_, k) => k !== i))}>🗑</button>
                </span>
              ) : null}
            </summary>
            <div className="item-body">
              <Fields fields={locked ? f.fields : f.fields} value={it} onChange={(nv) => onChange(items.map((x, k) => (k === i ? nv : x)))} ctx={ctx} />
            </div>
          </details>
        );
      })}
      {!f.fixed ? <button type="button" className="btn add" onClick={() => onChange([...items, f.blank()])}>+ {f.addLabel || "إضافة"}</button> : null}
    </div>
  );
}

export function Field({ f, value, onChange, ctx }) {
  switch (f.type) {
    case "t": return <TField f={f} value={value} onChange={onChange} />;
    case "tlist": return <TListField f={f} value={value} onChange={onChange} />;
    case "image": return <ImageField f={f} value={value} onChange={onChange} />;
    case "url": return <UrlField f={f} value={value} onChange={onChange} />;
    case "video": return <VideoField f={f} value={value} onChange={onChange} />;
    case "cats": return <CatsField f={f} value={value} onChange={onChange} ctx={ctx} />;
    case "list": return <ListField f={f} value={value} onChange={onChange} ctx={ctx} />;
    case "obj":
      return (
        <fieldset className="group">
          {f.label ? <legend>{f.label}</legend> : null}
          <Fields fields={f.fields} value={value || {}} onChange={onChange} ctx={ctx} />
        </fieldset>
      );
    default: return <SimpleField f={f} value={value} onChange={onChange} />;
  }
}

export function Fields({ fields, value, onChange, ctx }) {
  return (
    <>
      {fields.map((f, i) => {
        if (f.when && !f.when(value)) return null;
        return (
          <Field
            key={f.key || `self-${i}`}
            f={f}
            ctx={ctx}
            value={f.self ? value : value?.[f.key]}
            onChange={(nv) => onChange(f.self ? nv : { ...value, [f.key]: nv })}
          />
        );
      })}
    </>
  );
}
