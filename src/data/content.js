// ═══════════════════════════════════════════════════════════════
//  مصدر الداتا الوحيد للموقع كله (Single Source of Truth) — ثنائي اللغة
//  كل سكشن في الصفحة بيقرا من هنا. لما تعمل لوحة التحكم:
//  خلّي الـ API ترجّع نفس الشكل ده بالظبط وبدّل الـ import في src/app/[lang]/page.jsx.
//
//  النصوص: t("English", "العربي")  ← أي نص مترجم. المصفوفات كمان: t([..], [..])
//  الصور: ضعها في public/images بنفس المسارات المكتوبة هنا (مشتركة للّغتين).
// ═══════════════════════════════════════════════════════════════

const t = (en, ar) => ({ en, ar });

const content = {
  // ───────────── 1) الإعدادات العامة + SEO ─────────────
  site: {
    // غيّر الدومين هنا (أو من متغير البيئة NEXT_PUBLIC_SITE_URL)
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://drmohamedrasheed.com",
    defaultLang: "en", // اللغة اللي بيروحلها الزائر لما يفتح "/" (en أو ar)
    brand: t("Dr. Mohamed Rasheed Academy", "أكاديمية د. محمد رشيد"),
    tagline: t("Engineering & Computer Science", "الهندسة وعلوم الحاسب"),
    locale: t("en_US", "ar_EG"),
    themeColor: "#fdf6ef",
    seo: {
      title: t(
        "Dr. Mohamed Rasheed Academy | Online University Math, Physics & Programming Courses",
        "أكاديمية د. محمد رشيد | كورسات جامعية أونلاين: رياضيات وفيزياء وبرمجة",
      ),
      description: t(
        "Online university courses by Dr. Mohamed Rasheed: Calculus, Differential Equations, Linear Algebra, Programming, Engineering Physics, Statics and Dynamics for Engineering and Computer Science students. One-to-one or small groups, plus the University Foundation Diploma.",
        "كورسات جامعية أونلاين مع د. محمد رشيد: كالكولس، معادلات تفاضلية، جبر خطي، برمجة، فيزياء هندسية، ستاتيكا وداينامكس لطلاب الهندسة وعلوم الحاسب. فردي أو مجموعات صغيرة، بالإضافة إلى دبلومة التأهيل الجامعي.",
      ),
      ogImage: "/images/og-cover.jpg", // 1200x630
      keywords: t(
        [
          "Dr. Mohamed Rasheed",
          "Dr Mohamed Rasheed Academy",
          "Mohamed Rasheed",
          "Eng. Mohamed Rasheed",
          "Mohamed Rasheed Calculus",
          "Mohamed Rasheed university lecturer",
          "Mohamed Rasheed Academy Egypt",
          "online university courses Egypt",
          "Calculus 1 tutor online",
          "Calculus 2 tutor online",
          "Differential Equations tutor",
          "Linear Algebra tutor",
          "Engineering Physics tutor",
          "Statics and Dynamics tutor",
          "C++ OOP tutor",
          "Data Structures tutor",
          "Python Java programming tutor",
          "engineering mathematics online course",
          "Foundation Diploma Egypt",
          "American Diploma university foundation",
          "SAT Math tutor",
          "GUC BUE FUE math tutor",
          "Saudi equivalency Muadala university courses",
        ],
        [
          "د. محمد رشيد",
          "دكتور محمد رشيد",
          "محمد رشيد",
          "م. محمد رشيد",
          "أكاديمية د محمد رشيد",
          "دكتور محمد رشيد كالكولس",
          "مدرس كالكولس جامعة",
          "كورسات جامعية اونلاين",
          "كورس كالكولس 1 اونلاين",
          "كورس كالكولس 2 اونلاين",
          "مدرس معادلات تفاضلية",
          "مدرس جبر خطي",
          "مدرس رياضة هندسة",
          "مدرس فيزياء هندسة",
          "ستاتيكا وداينامكس",
          "مدرس برمجة جامعة",
          "هياكل بيانات و C++",
          "دبلومة تأهيلي جامعي",
          "كورس تأهيلي لطلاب الأمريكان دبلوم",
          "رياضيات SAT",
          "مدرس جامعة GUC BUE FUE",
          "معادلة سعودية كورسات جامعية",
          "دروس خصوصية جامعة اونلاين",
        ],
      ),
    },
  },

  // ───────────── 2) بيانات الشخص (للـ SEO / JSON-LD) ─────────────
  person: {
    name: t("Mohamed Rasheed", "محمد رشيد"),
    alternateNames: ["Dr. Mohamed Rasheed", "Eng. Mohamed Rasheed", "محمد رشيد", "د. محمد رشيد"],
    jobTitle: t(
      ["University Lecturer", "Communications & Electronics Engineer", "Curriculum Specialist"],
      ["محاضر جامعي", "مهندس اتصالات وإلكترونيات", "أخصائي مناهج"],
    ),
    image: "/images/dr-mohamed.jpg",
    knowsAbout: t(
      ["Calculus", "Linear Algebra", "Differential Equations", "Engineering Physics", "Statics", "Dynamics", "Programming", "Data Structures", "SAT Math"],
      ["كالكولس", "جبر خطي", "معادلات تفاضلية", "فيزياء هندسية", "ستاتيكا", "داينامكس", "برمجة", "هياكل بيانات", "رياضيات SAT"],
    ),
  },

  // أرقام الواتساب (بالصيغة الدولية بدون +). الأول هو الأساسي في كل الأزرار
  whatsapp: [
    { display: "01011552003", number: "201011552003" },
    { display: "01117041234", number: "201117041234" },
  ],
  whatsappGreeting: t(
    "Hello Dr. Mohamed, I'd like to book a free consultation.",
    "مرحباً دكتور محمد، أرغب في حجز استشارة مجانية.",
  ),

  // نصوص الواجهة العامة (aria + زرار اللغة)
  ui: {
    skip: t("Skip to content", "انتقل إلى المحتوى"),
    mainNav: t("Main", "القائمة الرئيسية"),
    mobileNav: t("Mobile", "قائمة الموبايل"),
    footerNav: t("Footer", "روابط الفوتر"),
    openMenu: t("Open menu", "فتح القائمة"),
    closeMenu: t("Close menu", "إغلاق القائمة"),
    backToTopAria: t("back to top", "العودة للأعلى"),
    contactForm: t("Contact form", "نموذج التواصل"),
    facultiesAria: t("Faculties", "الكليات"),
    starsAria: t("5 out of 5 stars", "5 من 5 نجوم"),
    filterAria: t("Filter courses", "تصفية الكورسات"),
    bookCourseMessage: t("Hello Dr. Mohamed, I'd like to book: {title}", "مرحباً دكتور محمد، أرغب في حجز كورس: {title}"),
    // زرار تبديل اللغة (بيعرض اسم اللغة التانية)
    switchLabel: t("العربية", "English"),
    switchShort: t("ع", "EN"),
    switchAria: t("Switch to Arabic", "Switch to English"),
  },

  // ───────────── 2.5) الروبوت المساعد (Assistant) ─────────────
  // enabled: false = الروبوت يختفي من الموقع خالص. كل خيار بيوجّه الزائر لسكشن.
  assistant: {
    enabled: true,
    greeting: t("Hi! What would you like to know?", "أهلاً! محتاج تعرف إيه؟"),
    title: t("How can I help?", "أقدر أساعدك إزاي؟"),
    intro: t("Pick a topic and I'll take you there.", "اختار موضوع وأنا أوصّلك له."),
    options: [
      { label: t("Browse the courses", "تصفّح الكورسات"), href: "#courses" },
      { label: t("Who the courses are for", "الكورسات لمين؟"), href: "#who" },
      { label: t("Foundation Diploma", "دبلومة التأهيل الجامعي"), href: "#diploma" },
      { label: t("How it works", "إزاي بنشتغل؟"), href: "#how" },
      { label: t("Student reviews", "آراء الطلاب"), href: "#reviews" },
      { label: t("Frequently asked questions", "الأسئلة الشائعة"), href: "#faq" },
      { label: t("Book via WhatsApp", "احجز عبر واتساب"), href: "#contact" },
    ],
    openLabel: t("Open the assistant", "افتح المساعد"),
    closeLabel: t("Close", "إغلاق"),
    dragHint: t("Drag me anywhere", "اسحبني لأي مكان"),
  },

  // ───────────── 3) Header + Footer ─────────────
  nav: {
    links: [
      { label: t("Courses", "الكورسات"), href: "#courses" },
      { label: t("Who I Teach", "من أُدرّس لهم"), href: "#who" },
      { label: t("Diploma", "الدبلومة"), href: "#diploma" },
      { label: t("About", "نبذة عني"), href: "#about" },
      { label: t("Contact", "تواصل معي"), href: "#contact" },
    ],
    cta: t("Book via WhatsApp", "احجز عبر واتساب"),
  },
  footer: {
    links: [
      { label: t("Courses", "الكورسات"), href: "#courses" },
      { label: t("Who I Teach", "من أُدرّس لهم"), href: "#who" },
      { label: t("Diploma", "الدبلومة"), href: "#diploma" },
      { label: t("About", "نبذة عني"), href: "#about" },
      { label: t("FAQ", "الأسئلة الشائعة"), href: "#faq" },
    ],
    backToTop: t("Back to top", "العودة للأعلى"),
  },

  // ───────────── 4) Hero ─────────────
  hero: {
    badge: t("University Lecturer · Engineering & CS", "محاضر جامعي · هندسة وعلوم حاسب"),
    titleStart: t("Master University Courses", "أتقن مواد الجامعة"),
    titleAccent: t("with Confidence.", "بثقة."),
    text: t(
      "Math, Physics, Programming & Mechanics for Engineering and Computer Science students — online, one-to-one or in groups.",
      "رياضيات وفيزياء وبرمجة وميكانيكا لطلاب الهندسة وعلوم الحاسب — أونلاين، فردي أو في مجموعات.",
    ),
    primaryCta: { label: t("View Courses", "تصفّح الكورسات"), href: "#courses" },
    secondaryCta: t("Book via WhatsApp", "احجز عبر واتساب"),
    stats: [
      { value: "11+", label: t("Years experience", "سنوات خبرة") },
      { value: "25+", label: t("Universities taught", "جامعة تم التدريس بها") },
      { value: "7", label: t("Core course tracks", "مسارات أساسية") },
      { value: "100%", label: t("Online live", "أونلاين مباشر") },
    ],
    image: {
      src: "/images/dr-mohamed.jpg",
      width: 982,
      height: 1216,
      alt: t(
        "Dr. Mohamed Rasheed, university lecturer and engineer, smiling in a dark suit",
        "د. محمد رشيد، محاضر جامعي ومهندس، مبتسماً ببدلة داكنة",
      ),
    },
  },

  // ───────────── 5) About ─────────────
  about: {
    id: "about",
    eyebrow: t("About the lecturer", "نبذة عن المحاضر"),
    title: t("Hello, I'm Dr. Mohamed", "أهلاً، أنا د. محمد"),
    image: { src: "/images/dr-mohamed.jpg", alt: t("Portrait of Dr. Mohamed Rasheed", "صورة شخصية للدكتور محمد رشيد") },
    paragraphs: t(
      [
        "I'm a Communications & Electronics Engineer and University Lecturer dedicated to simplifying hard university-level subjects. Trusted by students from top Egyptian, Arab, and international universities, I turn challenging math, physics, mechanics, and programming courses into clear, structured problem-solving sessions.",
        "Eng. Mohamed Rasheed is an Electrical Engineer (specializing in Communications & Electronics), a University Instructor for Engineering, Computer Science, and Business Informatics students, and a Certified American Diploma Educator & Curriculum Specialist. With over 11 years of teaching experience, he bridges complex theoretical concepts with practical, step-by-step methodologies to drive real academic excellence.",
      ],
      [
        "أنا مهندس اتصالات وإلكترونيات ومحاضر جامعي، مهمتي تبسيط المواد الجامعية الصعبة. يثق بي طلاب من أفضل الجامعات المصرية والعربية والدولية، وأحوّل مواد الرياضيات والفيزياء والميكانيكا والبرمجة الصعبة إلى جلسات حل مسائل واضحة ومنظّمة.",
        "م. محمد رشيد مهندس كهرباء (متخصص في الاتصالات والإلكترونيات)، ومدرّس جامعي لطلاب الهندسة وعلوم الحاسب ونظم المعلومات الإدارية، ومعلّم معتمد للدبلومة الأمريكية وأخصائي مناهج. بخبرة تدريس تتجاوز 11 عاماً، يربط المفاهيم النظرية المعقدة بمنهجيات عملية خطوة بخطوة لتحقيق تفوّق أكاديمي حقيقي.",
      ],
    ),
    faculties: t(
      ["Engineering", "Computer Science & IT", "Business Informatics", "Science", "Pharmacy & Health Sciences"],
      ["الهندسة", "علوم الحاسب وتكنولوجيا المعلومات", "نظم المعلومات الإدارية", "العلوم", "الصيدلة والعلوم الصحية"],
    ),
    expertiseTitle: t("Areas of expertise", "مجالات الخبرة"),
    expertise: t(
      [
        "Communications & Electronics Engineering",
        "University Instruction (Engineering, CS & Business Informatics)",
        "Calculus, Linear Algebra & Differential Equations",
        "Programming & Data Structures (Python, C++, Java)",
        "Physics, Circuits & Logic Design",
        "American Diploma & SAT Math",
        "Curriculum & Course Design",
      ],
      [
        "هندسة الاتصالات والإلكترونيات",
        "التدريس الجامعي (الهندسة وعلوم الحاسب ونظم المعلومات)",
        "الكالكولس والجبر الخطي والمعادلات التفاضلية",
        "البرمجة وهياكل البيانات (Python و C++ و Java)",
        "الفيزياء والدوائر والتصميم المنطقي",
        "الدبلومة الأمريكية ورياضيات SAT",
        "تصميم المناهج والكورسات",
      ],
    ),
  },

  // ───────────── 6) Courses (+ المودل) ─────────────
  // cats: لازم تطابق id من filters. المودل بيظهر لما المستخدم يدوس Details:
  //   modal.description (فقرات بـ \n\n) → modal.media
  // أنواع الـ media:
  //   { type: "image", src, alt, caption? }
  //   { type: "video", src: "/videos/x.mp4", poster?: "/images/..jpg", alt, caption? }
  //   { type: "embed", url: "https://www.youtube-nocookie.com/embed/VIDEO_ID", alt, caption? }
  courses: {
    id: "courses",
    eyebrow: t("Curriculum", "المنهج"),
    title: t("Courses", "الكورسات"),
    detailsLabel: t("Details", "التفاصيل"),
    closeLabel: t("Close", "إغلاق"),
    bookLabel: t("Book this course", "احجز هذا الكورس"),
    emptyText: t("This track is offered as a dedicated program.", "هذا المسار يُقدَّم كبرنامج مستقل."),
    emptyLink: { label: t("See the Foundation Diploma", "تعرّف على دبلومة التأهيل الجامعي"), href: "#diploma" },
    filters: [
      { id: "all", label: t("All", "الكل") },
      { id: "math", label: t("Mathematics", "الرياضيات") },
      { id: "programming", label: t("Programming", "البرمجة") },
      { id: "physics", label: t("Physics", "الفيزياء") },
      { id: "mechanics", label: t("Mechanics", "الميكانيكا") },
      { id: "diploma", label: t("Foundation Diploma", "دبلومة التأهيل") },
    ],
    items: [
      {
        id: "math-1",
        title: t("Math 1 – Calculus 1", "رياضة 1 – كالكولس 1"),
        short: t(
          "Functions, Limits & Continuity, Differentiation, Optimization, Series & Integration intro.",
          "الدوال، النهايات والاتصال، التفاضل، التحسين، المتسلسلات ومقدمة التكامل.",
        ),
        cats: ["math"],
        image: { src: "/images/courses/math-1.jpg", alt: t("Math 1 Calculus 1 course cover by Dr. Mohamed Rasheed", "غلاف كورس كالكولس 1 للدكتور محمد رشيد") },
        modal: {
          description: t(
            "A complete first university calculus course built around problem solving. We start with functions (graph, domain, range, composition), move through limits and continuity, then differentiation including inverse functions, and finish with applications such as optimization.\n\nThe course also introduces sequences and series and the first techniques of integration, with weekly past-paper drills matched to your own university syllabus.",
            "كورس كالكولس جامعي كامل مبني على حل المسائل. نبدأ بالدوال (الرسم والمجال والمدى والتركيب)، ثم النهايات والاتصال، ثم التفاضل بما فيه الدوال العكسية، وننتهي بالتطبيقات مثل التحسين.\n\nيقدّم الكورس أيضاً المتتابعات والمتسلسلات وأولى تقنيات التكامل، مع تدريبات أسبوعية على امتحانات سابقة مطابقة لمنهج جامعتك.",
          ),
          media: [
            { type: "image", src: "/images/courses/math-1/01.jpg", alt: t("Calculus 1 whiteboard session on limits", "حصة كالكولس 1 على السبورة عن النهايات") },
            { type: "video", src: "/videos/math-1-intro.mp4", poster: "/images/courses/math-1/video-poster.jpg", alt: t("Calculus 1 intro video", "فيديو تعريفي بكورس كالكولس 1"), caption: t("Short intro to the course", "مقدمة قصيرة عن الكورس") },
            { type: "embed", url: "https://www.youtube-nocookie.com/embed/VIDEO_ID", alt: t("Calculus 1 sample lesson on YouTube", "حصة تجريبية من كالكولس 1 على يوتيوب"), caption: t("Sample lesson", "حصة تجريبية") },
          ],
        },
      },
      {
        id: "math-2",
        title: t("Math 2 – Calculus 2", "رياضة 2 – كالكولس 2"),
        short: t(
          "Integration techniques, Areas & Volumes of Revolution, Multiple Integrals.",
          "تقنيات التكامل، المساحات وحجوم الدوران، التكاملات المتعددة.",
        ),
        cats: ["math"],
        image: { src: "/images/courses/math-2.jpg", alt: t("Math 2 Calculus 2 course cover by Dr. Mohamed Rasheed", "غلاف كورس كالكولس 2 للدكتور محمد رشيد") },
        modal: {
          description: t(
            "Everything you need for Calculus 2: integration techniques (algebraic, trigonometric, hyperbolic and inverse functions), areas and volumes of revolution, and multiple integrals (double and triple integrals over regions).",
            "كل ما تحتاجه في كالكولس 2: تقنيات التكامل (الجبرية والمثلثية والزائدية والدوال العكسية)، المساحات وحجوم الدوران، والتكاملات المتعددة (الثنائية والثلاثية على المناطق).",
          ),
          media: [{ type: "image", src: "/images/courses/math-2/01.jpg", alt: t("Calculus 2 integration worked example", "مثال محلول على التكامل في كالكولس 2") }],
        },
      },
      {
        id: "math-3",
        title: t("Math 3 – Diff. Equations", "رياضة 3 – معادلات تفاضلية"),
        short: t(
          "First-order ODEs, Higher-order ODEs, Systems & Phase Planes.",
          "معادلات الرتبة الأولى، الرتب العليا، المنظومات ومستويات الطور.",
        ),
        cats: ["math"],
        image: { src: "/images/courses/math-3.jpg", alt: t("Math 3 Differential Equations course cover", "غلاف كورس المعادلات التفاضلية") },
        modal: {
          description: t(
            "Differential equations from first principles: first-order ODEs (linear, Bernoulli, separation of variables), higher-order ODEs (homogeneous and non-homogeneous, with applications), and systems of ODEs with phase planes, solutions and trajectories.",
            "المعادلات التفاضلية من الأساس: معادلات الرتبة الأولى (الخطية وبرنولي وفصل المتغيرات)، والرتب العليا (المتجانسة وغير المتجانسة مع التطبيقات)، ومنظومات المعادلات مع مستويات الطور والحلول والمسارات.",
          ),
          media: [{ type: "image", src: "/images/courses/math-3/01.jpg", alt: t("Differential equations worked example", "مثال محلول على المعادلات التفاضلية") }],
        },
      },
      {
        id: "math-4",
        title: t("Math 4", "رياضة 4"),
        short: t("Linear Algebra / Advanced Math – details on request.", "جبر خطي / رياضيات متقدمة – التفاصيل عند الطلب."),
        cats: ["math"],
        image: { src: "/images/courses/math-4.jpg", alt: t("Math 4 Linear Algebra course cover", "غلاف كورس الجبر الخطي") },
        modal: {
          description: t(
            "Linear Algebra and advanced mathematics tailored to your faculty: matrices, systems of equations, eigenvalues and eigenvectors. Message Dr. Mohamed with your syllabus and he will design the plan around it.",
            "الجبر الخطي والرياضيات المتقدمة بما يناسب كليتك: المصفوفات ومنظومات المعادلات والقيم والمتجهات الذاتية. أرسل منهجك للدكتور محمد وسيصمم الخطة حوله.",
          ),
          media: [],
        },
      },
      {
        id: "programming",
        title: t("Programming & Software Eng.", "البرمجة وهندسة البرمجيات"),
        short: t("C, C++ OOP, Python, Java & Data Structures.", "C و C++ (OOP) و Python و Java وهياكل البيانات."),
        cats: ["programming"],
        image: { src: "/images/courses/programming.jpg", alt: t("Programming and Software Engineering course cover", "غلاف كورس البرمجة وهندسة البرمجيات") },
        modal: {
          description: t(
            "Hands-on programming for engineering and CS students: fundamentals of C (memory management, data structures), object-oriented programming in C++ (inheritance, polymorphism), Python for data science and scripting, and Java development (platform independence, GUI).",
            "برمجة عملية لطلاب الهندسة وعلوم الحاسب: أساسيات C (إدارة الذاكرة وهياكل البيانات)، والبرمجة كائنية التوجه في C++ (الوراثة وتعدد الأشكال)، و Python لعلوم البيانات والسكريبتات، وتطوير Java (استقلالية المنصة والواجهات الرسومية).",
          ),
          media: [{ type: "image", src: "/images/courses/programming/01.jpg", alt: t("Programming session on data structures", "حصة برمجة عن هياكل البيانات") }],
        },
      },
      {
        id: "engineering-physics",
        title: t("Engineering Physics", "الفيزياء الهندسية"),
        short: t(
          "Atomic & Nuclear, Electromagnetism, Wave Optics & Classical Mechanics.",
          "الفيزياء الذرية والنووية، الكهرومغناطيسية، بصريات الموجات والميكانيكا الكلاسيكية.",
        ),
        cats: ["physics"],
        image: { src: "/images/courses/engineering-physics.jpg", alt: t("Engineering Physics course cover", "غلاف كورس الفيزياء الهندسية") },
        modal: {
          description: t(
            "A full engineering physics track: atomic and nuclear physics (quantum mechanics, radioactive decay), electromagnetism (Maxwell's equations, circuit theory), wave and light (interference, diffraction, polarization) and classical mechanics (statics, dynamics, fluid mechanics).",
            "مسار فيزياء هندسية متكامل: الفيزياء الذرية والنووية (ميكانيكا الكم والاضمحلال الإشعاعي)، والكهرومغناطيسية (معادلات ماكسويل ونظرية الدوائر)، والموجات والضوء (التداخل والحيود والاستقطاب)، والميكانيكا الكلاسيكية (الستاتيكا والداينامكس وميكانيكا الموائع).",
          ),
          media: [{ type: "image", src: "/images/courses/engineering-physics/01.jpg", alt: t("Engineering physics worked example", "مثال محلول في الفيزياء الهندسية") }],
        },
      },
      {
        id: "statics",
        title: t("Statics", "الستاتيكا"),
        short: t(
          "Truss Analysis, Beam Mechanics, Centroids, Friction & Equilibrium.",
          "تحليل الجمالونات، ميكانيكا الكمرات، مراكز الثقل، الاحتكاك والاتزان.",
        ),
        cats: ["mechanics"],
        image: { src: "/images/courses/statics.jpg", alt: t("Statics course cover", "غلاف كورس الستاتيكا") },
        modal: {
          description: t(
            "Statics step by step: truss analysis (method of joints and sections), beam mechanics (shear and moment diagrams, load analysis), centroids and center of gravity for complex shapes, and friction and equilibrium of systems under frictional forces.",
            "الستاتيكا خطوة بخطوة: تحليل الجمالونات (طريقة المفاصل والمقاطع)، وميكانيكا الكمرات (مخططات القص والعزم وتحليل الأحمال)، ومراكز الثقل للأشكال المعقدة، والاحتكاك واتزان الأنظمة تحت قوى الاحتكاك.",
          ),
          media: [{ type: "image", src: "/images/courses/statics/01.jpg", alt: t("Statics truss analysis example", "مثال تحليل جمالون في الستاتيكا") }],
        },
      },
      {
        id: "dynamics",
        title: t("Dynamics", "الداينامكس"),
        short: t(
          "Kinematics, Kinetics, Work & Energy, Impulse & Momentum.",
          "الكينماتيكا، الكينتيكا، الشغل والطاقة، الدفع وكمية الحركة.",
        ),
        cats: ["mechanics"],
        image: { src: "/images/courses/dynamics.jpg", alt: t("Dynamics course cover", "غلاف كورس الداينامكس") },
        modal: {
          description: t(
            "Dynamics for engineering students: kinematics (rectilinear and curvilinear motion of a particle), kinetics (Newton's second law, particle and rigid body), work and energy principles, and impulse and momentum including rigid body dynamics.",
            "الداينامكس لطلاب الهندسة: الكينماتيكا (الحركة المستقيمة والمنحنية للجسيم)، والكينتيكا (قانون نيوتن الثاني للجسيم والجسم الجاسئ)، ومبادئ الشغل والطاقة، والدفع وكمية الحركة بما فيها ديناميكا الجسم الجاسئ.",
          ),
          media: [{ type: "image", src: "/images/courses/dynamics/01.jpg", alt: t("Dynamics worked example", "مثال محلول في الداينامكس") }],
        },
      },
    ],
  },

  // ───────────── 7) Who I Teach ─────────────
  who: {
    id: "who",
    eyebrow: t("Faculties & programs", "الكليات والبرامج"),
    title: t("Who I Teach", "من أُدرّس لهم"),
    items: [
      { icon: "gear", title: t("Faculty of Engineering", "كلية الهندسة"), tags: t(["Math", "Physics", "Statics", "Dynamics", "Programming", "Electronics"], ["رياضة", "فيزياء", "ستاتيكا", "داينامكس", "برمجة", "إلكترونيات"]) },
      { icon: "terminal", title: t("Faculty of Computer Science & Information", "كلية علوم الحاسب والمعلومات"), tags: t(["Math", "Programming", "Data Structures", "OOP"], ["رياضة", "برمجة", "هياكل بيانات", "OOP"]) },
      { icon: "flask", title: t("Other Faculties", "كليات أخرى"), tags: t(["Business Informatics", "Science", "Pharmacy", "Health Sciences"], ["نظم المعلومات الإدارية", "العلوم", "الصيدلة", "العلوم الصحية"]) },
      { icon: "award", title: t("Foundation Diploma", "دبلومة التأهيل"), tags: t(["American Diploma Graduates", "Saudi Equivalency (Muadala)"], ["خريجو الدبلومة الأمريكية", "المعادلة السعودية"]) },
    ],
  },

  // ───────────── 8) Diploma ─────────────
  diploma: {
    id: "diploma",
    eyebrow: t("Summer & holiday qualification", "تأهيل الصيف والإجازات"),
    title: t("University Foundation Diploma", "دبلومة التأهيل الجامعي"),
    text: t(
      "Designed for admission to all universities (GUC, BUE, FUE, etc.) with two dedicated intake groups: American Diploma graduates and Saudi Equivalency graduates.",
      "مصمَّمة للقبول في جميع الجامعات (GUC و BUE و FUE وغيرها) بمجموعتين مخصصتين: خريجو الدبلومة الأمريكية وخريجو المعادلة السعودية.",
    ),
    points: t(
      ["Advanced Mathematics (Calculus & Algebra)", "Fundamentals of Physics", "Core Programming Languages", "Introduction to Mechanics"],
      ["الرياضيات المتقدمة (كالكولس وجبر)", "أساسيات الفيزياء", "لغات البرمجة الأساسية", "مقدمة في الميكانيكا"],
    ),
    cta: t("Book your seat", "احجز مقعدك"),
    image: {
      src: "/images/diploma-poster.jpg",
      width: 800,
      height: 1000,
      alt: t(
        "Poster of the University Foundation Diploma for American Diploma students 2025 by Dr. Mohamed Rasheed Academy",
        "بوستر دبلومة التأهيل الجامعي لطلاب الدبلومة الأمريكية 2025 من أكاديمية د. محمد رشيد",
      ),
    },
  },

  // ───────────── 9) Universities ─────────────
  universities: {
    eyebrow: t("Academic track record", "السجل الأكاديمي"),
    title: t("Universities I've Taught At", "الجامعات التي درّستُ بها"),
    // أضف باقي الجامعات هنا (الشريط بيتكرر أوتوماتيك)
    items: t(
      ["Arab Academy (3 Branches)", "Open Arab University", "Galala University", "Suez Canal University", "King Salman International University", "Mansoura University"],
      ["الأكاديمية العربية (3 فروع)", "الجامعة العربية المفتوحة", "جامعة الجلالة", "جامعة قناة السويس", "جامعة الملك سلمان الدولية", "جامعة المنصورة"],
    ),
  },

  // ───────────── 10) How it works ─────────────
  how: {
    eyebrow: t("Methodology", "المنهجية"),
    title: t("How It Works", "كيف نعمل"),
    steps: [
      { title: t("Free consultation & level assessment", "استشارة مجانية وتقييم مستوى"), text: t("We review your university syllabus, upcoming exams, and current background.", "نراجع منهج جامعتك وامتحاناتك القادمة ومستواك الحالي.") },
      { title: t("Personalized study plan", "خطة دراسة مخصصة"), text: t("One-to-one or small group sessions paced around your semester schedule.", "حصص فردية أو مجموعات صغيرة بإيقاع يناسب جدول فصلك الدراسي.") },
      { title: t("Live online sessions", "حصص أونلاين مباشرة"), text: t("Interactive whiteboard explanation paired with real problem solving.", "شرح تفاعلي على السبورة مع حل مسائل حقيقية.") },
      { title: t("Practice, exam prep & follow-up", "تدريب وتحضير للامتحان ومتابعة"), text: t("Past-paper drills and continuous WhatsApp support up to exam day.", "تدريبات على امتحانات سابقة ودعم مستمر عبر واتساب حتى يوم الامتحان.") },
    ],
  },

  // ───────────── 11) Testimonials ─────────────
  reviews: {
    eyebrow: t("Testimonials", "آراء الطلاب"),
    title: t("Student Reviews", "تقييمات الطلاب"),
    items: [
      { name: t("Omar El-Masry", "عمر المصري"), meta: t("Engineering · GUC", "هندسة · GUC"), text: t("Dr. Mohamed made Math 2 and Statics click in just a few sessions. His step-by-step problem solving helped me earn an A- in my finals.", "جعل د. محمد مادتي كالكولس 2 والستاتيكا واضحتين في بضع حصص فقط. طريقته في الحل خطوة بخطوة ساعدتني على الحصول على A- في الامتحان النهائي.") },
      { name: t("Salma Hassan", "سلمى حسن"), meta: t("Computer Science · Cairo University", "علوم حاسب · جامعة القاهرة"), text: t("I struggled with C++ OOP and Data Structures until I joined his online group. Every concept was explained clearly with real exam practice.", "كنت أعاني في C++ OOP وهياكل البيانات حتى انضممت لمجموعته أونلاين. كل مفهوم شُرح بوضوح مع تدريب حقيقي على الامتحانات.") },
      { name: t("Youssef Khaled", "يوسف خالد"), meta: t("Foundation Diploma · BUE", "دبلومة التأهيل · BUE"), text: t("The summer Foundation Diploma gave me a huge head start after finishing the American Diploma. Entering Engineering felt completely manageable.", "أعطتني دبلومة التأهيل الصيفية أفضلية كبيرة بعد الدبلومة الأمريكية. أصبح دخول الهندسة أمراً سهلاً تماماً.") },
    ],
  },

  // ───────────── 12) FAQ ─────────────
  faq: {
    id: "faq",
    eyebrow: t("Questions", "الأسئلة"),
    title: t("Frequently Asked Questions", "الأسئلة الشائعة"),
    items: [
      { q: t("What does Math 1 (Calculus 1) cover?", "ماذا يغطي كورس رياضة 1 (كالكولس 1)؟"), a: t("Functions (graph, domain, range, composition), limits and continuity, differentiation including inverse functions, optimization and other applications, sequences and series, and an introduction to the techniques of integration.", "الدوال (الرسم والمجال والمدى والتركيب)، النهايات والاتصال، التفاضل بما فيه الدوال العكسية، التحسين وتطبيقات أخرى، المتتابعات والمتسلسلات، ومقدمة في تقنيات التكامل.") },
      { q: t("What does Math 2 (Calculus 2) cover?", "ماذا يغطي كورس رياضة 2 (كالكولس 2)؟"), a: t("Integration techniques (algebraic, trigonometric, hyperbolic and inverse functions), areas and volumes of revolution, and multiple integrals (double and triple integrals over regions).", "تقنيات التكامل (الجبرية والمثلثية والزائدية والدوال العكسية)، المساحات وحجوم الدوران، والتكاملات المتعددة (الثنائية والثلاثية على المناطق).") },
      { q: t("What is in Math 3 – Differential Equations?", "ماذا في رياضة 3 – المعادلات التفاضلية؟"), a: t("First-order ODEs (linear, Bernoulli, separation of variables), higher-order ODEs (homogeneous and non-homogeneous, with applications), and systems of ODEs with phase planes and trajectories.", "معادلات الرتبة الأولى (الخطية وبرنولي وفصل المتغيرات)، والرتب العليا (المتجانسة وغير المتجانسة مع التطبيقات)، ومنظومات المعادلات مع مستويات الطور والمسارات.") },
      { q: t("Which programming languages do you teach?", "ما لغات البرمجة التي تُدرّسها؟"), a: t("C (memory management and data structures), C++ with object-oriented programming, Python for data science and scripting, and Java including platform independence and GUI development.", "لغة C (إدارة الذاكرة وهياكل البيانات)، و C++ مع البرمجة كائنية التوجه، و Python لعلوم البيانات والسكريبتات، و Java بما فيها استقلالية المنصة وتطوير الواجهات.") },
      { q: t("What topics are covered in Engineering Physics?", "ما موضوعات الفيزياء الهندسية؟"), a: t("Atomic and nuclear physics, electromagnetism (Maxwell's equations and circuit theory), wave optics (interference, diffraction, polarization) and classical mechanics.", "الفيزياء الذرية والنووية، الكهرومغناطيسية (معادلات ماكسويل ونظرية الدوائر)، بصريات الموجات (التداخل والحيود والاستقطاب) والميكانيكا الكلاسيكية.") },
      { q: t("What is the difference between Statics and Dynamics?", "ما الفرق بين الستاتيكا والداينامكس؟"), a: t("Statics studies bodies at rest or in equilibrium: trusses, beams, centroids and friction. Dynamics studies bodies in motion: kinematics, kinetics, work and energy, impulse and momentum.", "الستاتيكا تدرس الأجسام الساكنة أو المتزنة: الجمالونات والكمرات ومراكز الثقل والاحتكاك. الداينامكس تدرس الأجسام المتحركة: الكينماتيكا والكينتيكا والشغل والطاقة والدفع وكمية الحركة.") },
      { q: t("What is the Foundation Diploma and who is it for?", "ما دبلومة التأهيل ولمن هي؟"), a: t("A summer and holiday qualification for admission to universities such as GUC, BUE and FUE. It has two intake groups: American Diploma graduates and Saudi Equivalency (Muadala) graduates.", "تأهيل صيفي وفي الإجازات للقبول في جامعات مثل GUC و BUE و FUE. لها مجموعتان: خريجو الدبلومة الأمريكية وخريجو المعادلة السعودية.") },
      { q: t("Can the courses be taken online? How long is each course?", "هل يمكن أخذ الكورسات أونلاين؟ وكم مدة كل كورس؟"), a: t("Yes, all sessions are live and online, one-to-one or in small groups. The length is planned around your syllabus and exam dates during the free consultation.", "نعم، جميع الحصص مباشرة وأونلاين، فردي أو في مجموعات صغيرة. تُحدَّد المدة حسب منهجك ومواعيد امتحاناتك خلال الاستشارة المجانية.") },
      { q: t("Do you teach students from my specific university?", "هل تُدرّس لطلاب جامعتي تحديداً؟"), a: t("Dr. Mohamed has taught students from many Egyptian, Arab and international universities. Send your university, faculty and syllabus on WhatsApp and he will confirm and plan with you.", "درّس د. محمد طلاباً من جامعات مصرية وعربية ودولية كثيرة. أرسل جامعتك وكليتك ومنهجك عبر واتساب وسيؤكد لك ويضع الخطة معك.") },
    ],
  },

  // ───────────── 13) Contact ─────────────
  contact: {
    id: "contact",
    eyebrow: t("Get in touch", "تواصل معنا"),
    title: t("Let's start your semester right.", "لنبدأ فصلك الدراسي بشكل صحيح."),
    text: t(
      "Send your faculty and course details, or message Dr. Mohamed directly on WhatsApp to book your free consultation.",
      "أرسل بيانات كليتك والكورس المطلوب، أو راسل د. محمد مباشرة على واتساب لحجز استشارتك المجانية.",
    ),
    badge: t("Available for new students — 100% online", "متاح لطلاب جدد — أونلاين 100%"),
    whatsappLabel: t("WhatsApp", "واتساب"),
    form: {
      nameLabel: t("Name", "الاسم"),
      namePlaceholder: t("Your full name", "اسمك بالكامل"),
      phoneLabel: t("Phone", "الهاتف"),
      phonePlaceholder: "010 xxxx xxxx",
      uniLabel: t("University & Faculty", "الجامعة والكلية"),
      uniPlaceholder: t("e.g., GUC — Engineering", "مثال: GUC — هندسة"),
      courseLabel: t("Course needed", "الكورس المطلوب"),
      messageLabel: t("Message", "الرسالة"),
      messagePlaceholder: t("Share your preferred schedule or topics…", "اكتب المواعيد أو الموضوعات المفضلة لديك…"),
      submit: t("Send request", "إرسال الطلب"),
      // الفورم بيفتح واتساب برسالة جاهزة (مفيش backend). غيّره لما تربط API.
      messageTemplate: t(
        "Hello Dr. Mohamed,\nName: {name}\nPhone: {phone}\nUniversity & Faculty: {uni}\nCourse: {course}\nMessage: {message}",
        "مرحباً دكتور محمد،\nالاسم: {name}\nالهاتف: {phone}\nالجامعة والكلية: {uni}\nالكورس: {course}\nالرسالة: {message}",
      ),
    },
  },
};

export default content;
