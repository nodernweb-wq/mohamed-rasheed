// وصف صفحات لوحة التحكم: كل section ليه صفحة، وكل صفحة بتعدّل مفاتيح من الداتا (content.js / Firestore)
// أنواع الحقول:
//  t      نص بلغتين (EN + AR)          tlist  قائمة نصوص بلغتين (سطر لكل عنصر؛ blocks = فقرات بينها سطر فاضي)
//  text   نص عادي (ltr)                number رقم
//  image  صورة (ترفع + تحسب الأبعاد + alt بلغتين). self = الحقل بيعدّل الـ object نفسه
//  url    رابط صورة فقط (بدون أبعاد)    video  فيديو mp4 (حد 100MB)    yt رابط يوتيوب → embed
//  select اختيار (options)              cats   اختيار تصنيفات الكورس
//  obj    مجموعة حقول                    list   قائمة عناصر (fields, blank, itemTitle, fixed)

const uid = () => Math.random().toString(36).slice(2, 8);
const blankT = () => ({ en: "", ar: "" });
const blankImage = () => ({ src: "", width: 0, height: 0, alt: blankT() });

const icons = [
  { value: "gear", label: "ترس (هندسة)" },
  { value: "terminal", label: "تيرمنال (برمجة)" },
  { value: "flask", label: "دورق (علوم)" },
  { value: "award", label: "وسام" },
  { value: "cap", label: "قبعة تخرج" },
  { value: "star", label: "نجمة" },
];

const mediaItem = {
  itemTitle: (m) => ({ image: "صورة", video: "فيديو", embed: "يوتيوب" }[m.type] || "ملف") + (m.caption?.ar ? ` — ${m.caption.ar}` : ""),
  blank: () => ({ type: "image", src: "", width: 0, height: 0, alt: blankT(), caption: blankT() }),
  fields: [
    { key: "type", type: "select", label: "نوع المحتوى", options: [{ value: "image", label: "صورة" }, { value: "video", label: "فيديو (mp4)" }, { value: "embed", label: "فيديو يوتيوب" }] },
    { self: true, type: "image", label: "الصورة", when: (m) => m.type === "image" },
    { key: "src", type: "video", label: "ملف الفيديو (حد أقصى 100 ميجا)", when: (m) => m.type === "video" },
    { key: "poster", type: "url", label: "صورة غلاف للفيديو (اختياري)", when: (m) => m.type === "video" },
    { key: "url", type: "yt", label: "رابط فيديو يوتيوب", when: (m) => m.type === "embed" },
    { key: "alt", type: "t", label: "وصف للمحتوى (للـ SEO وذوي الإعاقة)", when: (m) => m.type !== "image" },
    { key: "caption", type: "t", label: "تعليق تحت المحتوى (اختياري)" },
  ],
};

export const SECTIONS = [
  {
    id: "general",
    title: "الإعدادات العامة",
    icon: "⚙️",
    desc: "اسم الأكاديمية، بيانات الـ SEO، أرقام الواتساب",
    keys: ["site", "person", "whatsapp", "whatsappGreeting"],
    fields: [
      { key: "site", type: "obj", label: "الموقع", fields: [
        { key: "brand", type: "t", label: "اسم الأكاديمية" },
        { key: "tagline", type: "t", label: "الوصف تحت الاسم" },
        { key: "seo", type: "obj", label: "محركات البحث (SEO)", fields: [
          { key: "title", type: "t", label: "عنوان الصفحة في جوجل" },
          { key: "description", type: "t", label: "وصف الصفحة في جوجل", multiline: true },
          { key: "keywords", type: "tlist", label: "الكلمات المفتاحية (كلمة في كل سطر)" },
          { key: "ogImage", type: "url", label: "صورة المشاركة على السوشيال (1200×630)" },
        ] },
      ] },
      { key: "person", type: "obj", label: "بيانات الدكتور", fields: [
        { key: "name", type: "t", label: "الاسم" },
        { key: "jobTitle", type: "tlist", label: "المسميات الوظيفية" },
        { key: "knowsAbout", type: "tlist", label: "مجالات التخصص" },
        { key: "image", type: "url", label: "صورة الدكتور (تظهر لجوجل)" },
      ] },
      { key: "whatsapp", type: "list", label: "أرقام الواتساب (الأول هو الأساسي)", addLabel: "إضافة رقم", itemTitle: (w) => w.display || "رقم جديد",
        blank: () => ({ display: "", number: "" }),
        fields: [
          { key: "display", type: "text", label: "الرقم كما يظهر (مثال: 01011552003)" },
          { key: "number", type: "text", label: "الرقم بالصيغة الدولية بدون + (مثال: 201011552003)" },
        ] },
      { key: "whatsappGreeting", type: "t", label: "رسالة الواتساب الجاهزة" },
    ],
  },
  {
    id: "assistant",
    title: "الروبوت المساعد",
    icon: "🤖",
    desc: "روبوت صغير بيساعد الزائر يوصل للسكشن اللي عايزه (تقدر توقّفه)",
    keys: ["assistant"],
    fields: [{ key: "assistant", type: "obj", fields: [
      { key: "enabled", type: "bool", label: "إظهار الروبوت في الموقع", hint: "لو شيلت العلامة الروبوت بيختفي من الموقع خالص" },
      { key: "greeting", type: "t", label: "الجملة اللي بتظهر جنب الروبوت أول ما الزائر يفتح" },
      { key: "title", type: "t", label: "عنوان النافذة" },
      { key: "intro", type: "t", label: "جملة تحت العنوان" },
      { key: "options", type: "list", label: "الاختيارات (كل واحد بيوديه لسكشن)", addLabel: "إضافة اختيار", itemTitle: (o) => o.label?.ar || o.label?.en || "اختيار جديد",
        blank: () => ({ label: blankT(), href: "#courses" }),
        fields: [
          { key: "label", type: "t", label: "النص" },
          { key: "href", type: "select", label: "يوديه لأنهي سكشن؟", options: [
            { value: "#top", label: "أول الصفحة" }, { value: "#courses", label: "الكورسات" }, { value: "#who", label: "من أُدرّس لهم" },
            { value: "#diploma", label: "دبلومة التأهيل" }, { value: "#about", label: "نبذة عني" }, { value: "#how", label: "كيف نعمل" },
            { value: "#reviews", label: "آراء الطلاب" }, { value: "#faq", label: "الأسئلة الشائعة" }, { value: "#contact", label: "التواصل" },
          ] },
        ] },
    ] }],
  },
  {
    id: "menu",
    title: "القائمة والفوتر",
    icon: "🧭",
    desc: "أسماء روابط القائمة العلوية والفوتر",
    keys: ["nav", "footer"],
    fields: [
      { key: "nav", type: "obj", label: "القائمة العلوية", fields: [
        { key: "links", type: "list", fixed: true, label: "الروابط", itemTitle: (l) => l.label?.ar || "رابط", fields: [{ key: "label", type: "t", label: "الاسم" }] },
        { key: "cta", type: "t", label: "زر الواتساب" },
      ] },
      { key: "footer", type: "obj", label: "الفوتر", fields: [
        { key: "links", type: "list", fixed: true, label: "الروابط", itemTitle: (l) => l.label?.ar || "رابط", fields: [{ key: "label", type: "t", label: "الاسم" }] },
        { key: "backToTop", type: "t", label: "نص العودة للأعلى" },
      ] },
    ],
  },
  {
    id: "hero",
    title: "الواجهة الرئيسية (Hero)",
    icon: "🏠",
    desc: "العنوان، الأزرار، الإحصائيات وصورة الدكتور",
    keys: ["hero"],
    fields: [{ key: "hero", type: "obj", fields: [
      { key: "badge", type: "t", label: "الشارة الصغيرة" },
      { key: "titleStart", type: "t", label: "العنوان (الجزء الأول)" },
      { key: "titleAccent", type: "t", label: "العنوان (الجزء الملوّن)" },
      { key: "text", type: "t", label: "الوصف", multiline: true },
      { key: "primaryCta", type: "obj", label: "الزر الرئيسي", fields: [{ key: "label", type: "t", label: "النص" }] },
      { key: "secondaryCta", type: "t", label: "نص زر الواتساب" },
      { key: "stats", type: "list", label: "الإحصائيات", addLabel: "إضافة إحصائية", itemTitle: (s) => `${s.value || ""} ${s.label?.ar || ""}`,
        blank: () => ({ value: "", label: blankT() }),
        fields: [{ key: "value", type: "text", label: "الرقم (مثال: 11+)" }, { key: "label", type: "t", label: "الوصف" }] },
      { key: "image", type: "image", label: "صورة الدكتور", hint: "الأفضل صورة طولية بخلفية هادئة" },
    ] }],
  },
  {
    id: "about",
    title: "نبذة عن الدكتور",
    icon: "👤",
    desc: "الفقرات، الكليات ومجالات الخبرة",
    keys: ["about"],
    fields: [{ key: "about", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "image", type: "image", label: "الصورة الدائرية" },
      { key: "paragraphs", type: "tlist", blocks: true, label: "الفقرات (اترك سطراً فاضياً بين كل فقرة)" },
      { key: "faculties", type: "tlist", label: "الكليات (واحدة في كل سطر)" },
      { key: "expertiseTitle", type: "t", label: "عنوان مجالات الخبرة" },
      { key: "expertise", type: "tlist", label: "مجالات الخبرة (Tags — واحدة في كل سطر)" },
    ] }],
  },
  {
    id: "courses",
    title: "الكورسات",
    icon: "📚",
    desc: "الكروت، التصنيفات ومحتوى نافذة التفاصيل",
    keys: ["courses"],
    fields: [{ key: "courses", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "عنوان القسم" },
      { key: "detailsLabel", type: "t", label: "نص زر التفاصيل" },
      { key: "bookLabel", type: "t", label: "نص زر الحجز داخل النافذة" },
      { key: "filters", type: "list", fixedFirst: true, label: "التصنيفات (أزرار الفلتر)", addLabel: "إضافة تصنيف", itemTitle: (f) => f.label?.ar || "تصنيف",
        blank: () => ({ id: "f" + uid(), label: blankT() }), fields: [{ key: "label", type: "t", label: "الاسم" }] },
      { key: "items", type: "list", label: "الكورسات", addLabel: "إضافة كورس", itemTitle: (c) => c.title?.ar || c.title?.en || "كورس جديد",
        blank: () => ({ id: "c" + uid(), title: blankT(), short: blankT(), cats: [], image: blankImage(), modal: { description: blankT(), media: [] } }),
        fields: [
          { key: "title", type: "t", label: "اسم الكورس" },
          { key: "short", type: "t", label: "وصف قصير على الكارت", multiline: true },
          { key: "cats", type: "cats", label: "التصنيف" },
          { key: "image", type: "image", label: "صورة الكارت", hint: "الكارت بياخد نفس أبعاد الصورة بالظبط (مفيش قص)" },
          { key: "modal", type: "obj", label: "نافذة التفاصيل (تظهر لما يضغط على الكارت)", fields: [
            { key: "description", type: "t", multiline: true, tall: true, label: "الوصف (اترك سطراً فاضياً بين كل فقرة)" },
            { key: "media", type: "list", label: "الصور والفيديوهات (تظهر بعد الوصف بالترتيب)", addLabel: "إضافة صورة / فيديو", ...mediaItem },
          ] },
        ] },
    ] }],
  },
  {
    id: "who",
    title: "من أُدرّس لهم",
    icon: "🎓",
    desc: "الكليات والبرامج",
    keys: ["who"],
    fields: [{ key: "who", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "items", type: "list", label: "الكروت", addLabel: "إضافة كارت", itemTitle: (i) => i.title?.ar || "كارت جديد",
        blank: () => ({ icon: "gear", title: blankT(), tags: { en: [], ar: [] } }),
        fields: [
          { key: "icon", type: "select", label: "الأيقونة", options: icons },
          { key: "title", type: "t", label: "العنوان" },
          { key: "tags", type: "tlist", label: "الوسوم (واحد في كل سطر)" },
        ] },
    ] }],
  },
  {
    id: "diploma",
    title: "دبلومة التأهيل",
    icon: "🏅",
    desc: "البوستر والنقاط وزر الحجز",
    keys: ["diploma"],
    fields: [{ key: "diploma", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "text", type: "t", label: "الوصف", multiline: true },
      { key: "points", type: "tlist", label: "النقاط (واحدة في كل سطر)" },
      { key: "cta", type: "t", label: "نص زر الحجز" },
      { key: "image", type: "image", label: "بوستر الدبلومة", hint: "الأفضل صورة طولية 4:5" },
    ] }],
  },
  {
    id: "universities",
    title: "الجامعات",
    icon: "🏛️",
    desc: "قائمة الجامعات المتحركة",
    keys: ["universities"],
    fields: [{ key: "universities", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "items", type: "tlist", label: "الجامعات (جامعة في كل سطر)" },
    ] }],
  },
  {
    id: "how",
    title: "كيف نعمل",
    icon: "🪜",
    desc: "خطوات العمل",
    keys: ["how"],
    fields: [{ key: "how", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "steps", type: "list", label: "الخطوات (بالترتيب)", addLabel: "إضافة خطوة", itemTitle: (s) => s.title?.ar || "خطوة جديدة",
        blank: () => ({ title: blankT(), text: blankT() }),
        fields: [{ key: "title", type: "t", label: "العنوان" }, { key: "text", type: "t", label: "الوصف", multiline: true }] },
    ] }],
  },
  {
    id: "reviews",
    title: "آراء الطلاب",
    icon: "⭐",
    desc: "التقييمات",
    keys: ["reviews"],
    fields: [{ key: "reviews", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "items", type: "list", label: "التقييمات", addLabel: "إضافة تقييم", itemTitle: (r) => r.name?.ar || "تقييم جديد",
        blank: () => ({ name: blankT(), meta: blankT(), text: blankT() }),
        fields: [{ key: "name", type: "t", label: "اسم الطالب" }, { key: "meta", type: "t", label: "الكلية / الجامعة" }, { key: "text", type: "t", label: "الرأي", multiline: true }] },
    ] }],
  },
  {
    id: "faq",
    title: "الأسئلة الشائعة",
    icon: "❓",
    desc: "الأسئلة والإجابات",
    keys: ["faq"],
    fields: [{ key: "faq", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "items", type: "list", label: "الأسئلة", addLabel: "إضافة سؤال", itemTitle: (q) => q.q?.ar || q.q?.en || "سؤال جديد",
        blank: () => ({ q: blankT(), a: blankT() }),
        fields: [{ key: "q", type: "t", label: "السؤال" }, { key: "a", type: "t", label: "الإجابة", multiline: true }] },
    ] }],
  },
  {
    id: "contact",
    title: "التواصل",
    icon: "✉️",
    desc: "نصوص قسم التواصل ونموذج الحجز",
    keys: ["contact"],
    fields: [{ key: "contact", type: "obj", fields: [
      { key: "eyebrow", type: "t", label: "العنوان الصغير" },
      { key: "title", type: "t", label: "العنوان" },
      { key: "text", type: "t", label: "الوصف", multiline: true },
      { key: "badge", type: "t", label: "شارة التوفر" },
      { key: "whatsappLabel", type: "t", label: "كلمة واتساب" },
      { key: "form", type: "obj", label: "نموذج التواصل", fields: [
        { key: "nameLabel", type: "t", label: "عنوان حقل الاسم" },
        { key: "namePlaceholder", type: "t", label: "مثال حقل الاسم" },
        { key: "phoneLabel", type: "t", label: "عنوان حقل الهاتف" },
        { key: "uniLabel", type: "t", label: "عنوان حقل الجامعة" },
        { key: "uniPlaceholder", type: "t", label: "مثال حقل الجامعة" },
        { key: "courseLabel", type: "t", label: "عنوان حقل الكورس" },
        { key: "messageLabel", type: "t", label: "عنوان حقل الرسالة" },
        { key: "messagePlaceholder", type: "t", label: "مثال حقل الرسالة" },
        { key: "submit", type: "t", label: "نص زر الإرسال" },
        { key: "messageTemplate", type: "t", multiline: true, tall: true, label: "قالب رسالة الواتساب", hint: "استخدم {name} {phone} {uni} {course} {message}" },
      ] },
    ] }],
  },
];
