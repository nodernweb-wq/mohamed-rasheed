import "server-only";
import fs from "node:fs";
import path from "node:path";
import defaults from "@/data/content";
import { adminDb, firebaseConfigured } from "@/lib/firebase-admin";
import { isDevBypass } from "@/lib/dev-mode";

// الداتا بتتخزن في Firestore: collection "site" / document "content"
// كل مفتاح من المفاتيح دي (hero, about, courses ...) ليه حقل في الـ document.
const COL = "site";
const DOC = "content";
const DEV_FILE = path.join(process.cwd(), ".data", "content.json");

// المفاتيح اللي لوحة التحكم تقدر تعدلها
// بيدمج المحفوظ فوق الافتراضي: أي حقل جديد في الكود بيظهر حتى لو القسم اتحفظ قبل كده
const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const deepMerge = (base, over) => {
  if (!isObj(base) || !isObj(over)) return over === undefined ? base : over;
  const out = { ...base };
  for (const k of Object.keys(over)) out[k] = deepMerge(base[k], over[k]);
  return out;
};

export const EDITABLE_KEYS = [
  "site", "person", "whatsapp", "whatsappGreeting", "nav", "footer",
  "hero", "assistant", "about", "courses", "who", "diploma", "universities", "how", "reviews", "faq", "contact",
];

async function readStored() {
  if (isDevBypass()) {
    try { return JSON.parse(fs.readFileSync(DEV_FILE, "utf8")); } catch { return {}; }
  }
  if (!firebaseConfigured()) return {};
  const snap = await adminDb().collection(COL).doc(DOC).get();
  return snap.exists ? snap.data() : {};
}

// المحتوى النهائي = الافتراضي (content.js) + اللي اتعدل من لوحة التحكم
export async function getContent() {
  let stored = {};
  try {
    stored = await readStored();
  } catch (e) {
    console.error("[content] fallback to defaults:", e?.message);
  }
  const out = { ...defaults };
  for (const k of EDITABLE_KEYS) if (stored[k] !== undefined) out[k] = deepMerge(defaults[k], stored[k]);
  // دول بيتحكم فيهم الكود/الـ env مش اللوحة
  out.site = { ...out.site, url: defaults.site.url, defaultLang: defaults.site.defaultLang, locale: defaults.site.locale, themeColor: defaults.site.themeColor };
  return out;
}

export async function saveKeys(updates) {
  const clean = {};
  for (const [k, v] of Object.entries(updates)) {
    if (!EDITABLE_KEYS.includes(k)) throw new Error(`Invalid key: ${k}`);
    clean[k] = JSON.parse(JSON.stringify(v)); // يشيل undefined
  }
  if (isDevBypass()) {
    fs.mkdirSync(path.dirname(DEV_FILE), { recursive: true });
    let cur = {};
    try { cur = JSON.parse(fs.readFileSync(DEV_FILE, "utf8")); } catch {}
    fs.writeFileSync(DEV_FILE, JSON.stringify({ ...cur, ...clean }, null, 2));
    return;
  }
  await adminDb().collection(COL).doc(DOC).set(clean, { merge: true });
}
