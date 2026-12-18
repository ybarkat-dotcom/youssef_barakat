/* EDIT THIS FILE / عدّل الملف ده
   Change the text inside quotation marks. Keep quotes and commas in place.
   en = English, ar = Arabic. Keep both up to date. Save and reopen index.html.
   The site never sends this content anywhere. See README for adding a project. */
window.PORTFOLIO = {
  // 1. NAME, INTRO & AVAILABILITY / الاسم والنبذة والتوفر
  name: { en: "Youssef Barakat", ar: "يوسف بركات" },
  brand: "YB",
  // PHOTO: replace portrait.webp in this folder, or change the filename below.
  photo: "portrait.webp",
  // SERVICES ILLUSTRATION: the second drawing used beside the services intro.
  photoServices: "portrait-services.webp",
  // SECTION ART: one drawing sits above each section heading. Same character, same style.
  // Set img to "" to hide a section's drawing. Files are 16:9 with a transparent background.
  sectionArt: {
    projects: { img: "art-projects.webp", alt: { en: "Illustration of Youssef Barakat holding an open folder with project cards fanning out of it", ar: "رسم ليوسف بركات يفتح ملفًا وتتطاير منه بطاقات المشروعات" } },
    about: { img: "art-about.webp", alt: { en: "Illustration of Youssef Barakat seated at his desk, thinking, with a notebook and a laptop in front of him", ar: "رسم ليوسف بركات جالسًا إلى مكتبه يفكّر، وأمامه دفتر وحاسوب" } },
    experience: { img: "art-experience.webp", alt: { en: "Illustration of Youssef Barakat beside a rising staircase, one hand indicating it", ar: "رسم ليوسف بركات بجانب سلّم صاعد وهو يشير إليه" } },
    skills: { img: "art-skills.webp", alt: { en: "Illustration of Youssef Barakat with abstract data and code symbols orbiting around him", ar: "رسم ليوسف بركات تدور حوله رموز البيانات والبرمجة" } },
    credentials: { img: "art-credentials.webp", alt: { en: "Illustration of Youssef Barakat holding a certificate with a small ribbon", ar: "رسم ليوسف بركات يحمل شهادة بشريط صغير" } },
    contact: { img: "art-contact.webp", alt: { en: "Illustration of Youssef Barakat waving with one hand and holding out a card with the other", ar: "رسم ليوسف بركات يلوّح بيده ويقدّم بطاقة باليد الأخرى" } }
  },
  // MOTION / الحركة: gentle movement on the drawings. Set any one to false to switch it off.
  // heroChart needs the dashboard still in his hand in portrait.webp;
  // serviceCards needs portrait-services.webp with the three cards cut out into svc-card-*.webp.
  motion: {
    heroFloat: true,    // the hero drawing breathes slowly up and down
    heroChart: true,    // the bars in the dashboard he holds fill in, on a loop
    serviceCards: true  // the floating cards in the services drawing drift, each on its own timing
  },
  // CV: the PDF that the Download CV buttons open. Keep it at this path in the site.
  resume: "assets/resume/Youssef_Barakat_CV.pdf",
  hero: {
    label: { en: "BUSINESS ANALYSIS / DATA ENGINEERING / BI", ar: "تحليل الأعمال / هندسة البيانات / ذكاء الأعمال" },
    pitch: { en: "Good data. Better decisions.", ar: "بيانات موثوقة. قرارات أفضل." },
    intro: {
      en: "At Mismar, I build the pipelines and reporting behind automotive parts operations. I also teach practical data skills at Barakat Analytics, the training practice I founded.",
      ar: "أبني في مسمار خطوط معالجة البيانات والتقارير التي تدعم عمليات قطع غيار السيارات. وأدرّس مهارات البيانات عمليًا في Barakat Analytics، المبادرة التدريبية التي أسستها."
    },
    availability: { en: "Open to remote work only", ar: "متاح للعمل عن بُعد فقط" },
    region: { en: "Gulf and international teams", ar: "مع فرق خليجية ودولية" },
    flow: [
      { en: "Source data", ar: "مصادر البيانات" },
      { en: "Data pipelines", ar: "معالجة البيانات" },
      { en: "Reports & decisions", ar: "التقارير والقرارات" }
    ]
  },

  // 2. CONTACT / التواصل
  contact: {
    email: "youssefbarkat145@gmail.com",
    phone: "+20 111 118 5921",
    linkedin: "https://www.linkedin.com/in/youssef-barakat-7b191438b",
    github: "https://github.com/ybarkat-dotcom",
    note: {
      en: "Looking for a business analyst, data engineer, or BI specialist for a remote role or project? Tell me what you’re working on.",
      ar: "تبحث عن محلل أعمال أو مهندس بيانات أو متخصص ذكاء أعمال لوظيفة أو مشروع عن بُعد؟ أخبرني بما تعمل عليه."
    }
  },

  // 3. PROJECTS / المشروعات
  // visual can be pipeline, dashboard, forecast or segments. url is optional.
  projects: [
    {
      type: { en: "Data engineering", ar: "هندسة البيانات" }, visual: "pipeline",
      title: { en: "Data Warehouse & Reporting Pipeline", ar: "مستودع بيانات وخط معالجة للتقارير" },
      summary: { en: "Built ETL pipelines and a central reporting layer in BigQuery.", ar: "بنيت خطوط ETL وطبقة تقارير مركزية على BigQuery." },
      outcome: { en: "Power BI dashboards use the modeled data from one place.", ar: "تعتمد لوحات Power BI على بيانات منظّمة من مصدر واحد." },
      tools: ["SQL", "BigQuery", "Power BI"], url: ""
    },
    {
      type: { en: "Business intelligence", ar: "ذكاء الأعمال" }, visual: "dashboard",
      title: { en: "Business Intelligence Dashboard", ar: "لوحة ذكاء أعمال" },
      summary: { en: "Built an interactive Power BI dashboard on top of SQL and Excel models.", ar: "بنيت لوحة Power BI تفاعلية تعتمد على نماذج SQL وExcel." },
      outcome: { en: "Stakeholders can track KPIs and explore trends without asking for one-off data pulls.", ar: "يستطيع أصحاب المصلحة متابعة مؤشرات الأداء واستكشاف الاتجاهات دون طلب استخراج البيانات في كل مرة." },
      tools: ["Power BI", "SQL", "Excel"], url: ""
    },
    {
      type: { en: "Predictive analytics", ar: "التحليل التنبؤي" }, visual: "forecast",
      title: { en: "Sales Forecasting Model", ar: "نموذج للتنبؤ بالمبيعات" },
      summary: { en: "Prepared features, trained a model on historical sales, and evaluated its forecasts.", ar: "جهّزت خصائص النموذج ودرّبته على بيانات المبيعات السابقة وقيّمت توقعاته." },
      outcome: { en: "The forecasts give planners an estimate of future sales to work from.", ar: "توفّر التوقعات تقديرًا للمبيعات المستقبلية يمكن الاعتماد عليه كنقطة بداية للتخطيط." },
      tools: ["Python", "Pandas", "scikit-learn"], url: ""
    },
    {
      type: { en: "Business analysis", ar: "تحليل الأعمال" }, visual: "segments",
      title: { en: "E-Commerce Analytics", ar: "تحليل بيانات التجارة الإلكترونية" },
      summary: { en: "Analyzed sales, products, and customer behavior, then presented the findings in Tableau.", ar: "حلّلت المبيعات والمنتجات وسلوك العملاء، ثم عرضت النتائج على Tableau." },
      outcome: { en: "Identified the products and customer segments driving revenue.", ar: "حدّدت المنتجات وشرائح العملاء التي تقود الإيرادات." },
      tools: ["SQL", "Python", "Tableau"], url: ""
    }
  ],

  // 4. MISMAR EXPERIENCE / الخبرة في مسمار
  mismar: {
    name: { en: "Mismar", ar: "مسمار" },
    industry: { en: "Automotive parts & services · Saudi Arabia", ar: "قطع غيار وخدمات السيارات · السعودية" },
    roles: [
      {
        title: { en: "Junior Data Engineer", ar: "مهندس بيانات مبتدئ" },
        date: { en: "Mar 2026 to present · Remote", ar: "مارس 2026 حتى الآن · عن بُعد" },
        detail: { en: "Build and maintain SQL and Python pipelines for BI and operational reporting. Improve data quality and help teams automate recurring reports.", ar: "أبني وأصون خطوط معالجة البيانات باستخدام SQL وPython لدعم ذكاء الأعمال والتقارير التشغيلية. أعمل على تحسين جودة البيانات وأساعد الفرق في أتمتة التقارير الدورية." }
      },
      {
        title: { en: "Business Analyst", ar: "محلل أعمال" },
        date: { en: "Nov 2025 to present · Remote", ar: "نوفمبر 2025 حتى الآن · عن بُعد" },
        detail: { en: "Analyze automotive sales and operations in SQL and Power BI to support pricing. Build KPI dashboards for service centers and validate data for monthly stakeholder reports.", ar: "أحلّل مبيعات وعمليات قطاع السيارات باستخدام SQL وPower BI لدعم قرارات التسعير. أبني لوحات مؤشرات لمراكز الخدمة وأتحقق من بيانات التقارير الشهرية لأصحاب المصلحة." }
      },
      {
        title: { en: "Operations Manager & Spare Parts Supervisor", ar: "مدير عمليات ومشرف قطع غيار" },
        date: { en: "Apr to Nov 2025", ar: "أبريل حتى نوفمبر 2025" },
        detail: { en: "Coordinated daily spare parts operations and led inventory improvements aimed at reducing stockouts and clearing workflow bottlenecks.", ar: "نسّقت عمليات قطع الغيار اليومية وقدت تحسينات في إدارة المخزون بهدف تقليل نفاد الأصناف ومعالجة نقاط التعطّل." }
      }
    ]
  },

  // 5. BARAKAT ANALYTICS / بركات أناليتكس
  teaching: {
    name: "Barakat Analytics",
    count: "2,500+",
    metric: { en: "students trained", ar: "طالب تدرّبوا على تحليل البيانات" },
    role: { en: "Founder & CEO · AI & Data Instructor", ar: "المؤسس والرئيس التنفيذي · مدرّب الذكاء الاصطناعي والبيانات" },
    date: { en: "Nov 2025 to present", ar: "نوفمبر 2025 حتى الآن" },
    detail: { en: "I started Barakat Analytics to teach students and professionals by having them work through real data tasks. I teach Excel, SQL, Power BI, and Python through applied projects.", ar: "أسست Barakat Analytics لتعليم الطلاب والمهنيين من خلال مهام عملية على البيانات. أدرّس Excel وSQL وPower BI وPython عبر مشروعات تطبيقية." }
  },

  // 6. TECHNICAL SKILLS / المهارات التقنية
  stack: [
    { name: { en: "Data Engineering", ar: "هندسة البيانات" }, detail: { en: "Build and maintain data pipelines, and check the quality of the data before it reaches reporting.", ar: "أبني خطوط معالجة البيانات وأصونها، وأتحقق من جودة البيانات قبل استخدامها في التقارير." }, groups: [
      { name: { en: "Programming", ar: "البرمجة" }, items: ["SQL", "Python", "C++"] },
      { name: { en: "Data workflows", ar: "سير عمل البيانات" }, items: [{ en: "ETL and data pipelines", ar: "عمليات ETL وخطوط معالجة البيانات" }, { en: "Data cleaning and validation", ar: "تنظيف البيانات والتحقق منها" }] }
    ] },
    { name: { en: "Business Intelligence & Databases", ar: "ذكاء الأعمال وقواعد البيانات" }, detail: { en: "Build dashboards and visual reports using data from spreadsheets and databases.", ar: "أبني لوحات متابعة وتقارير مرئية باستخدام بيانات من جداول البيانات وقواعد البيانات." }, groups: [
      { name: { en: "Reporting and visualization", ar: "إعداد التقارير وعرض البيانات" }, items: ["Power BI", "Looker Studio", "Tableau", "Advanced Excel", { en: "Data visualization", ar: "التصور البصري للبيانات" }] },
      { name: { en: "Databases", ar: "قواعد البيانات" }, items: ["PostgreSQL", "MySQL", "Oracle", "SQL Server"] }
    ] },
    { name: { en: "Business Analysis", ar: "تحليل الأعمال" }, detail: { en: "Use sales, pricing, and inventory data to help teams understand performance and decide what to change.", ar: "أستخدم بيانات المبيعات والتسعير والمخزون لمساعدة الفرق على فهم الأداء وتحديد ما يحتاج إلى تغيير." }, groups: [
      { name: { en: "Performance and operations", ar: "الأداء والعمليات" }, items: [{ en: "KPI reporting", ar: "تقارير مؤشرات الأداء" }, { en: "Sales and pricing analysis", ar: "تحليل المبيعات والتسعير" }, { en: "Inventory management", ar: "إدارة المخزون" }] },
      { name: { en: "Processes and communication", ar: "العمليات والتواصل" }, items: [{ en: "Business process improvement", ar: "تحسين عمليات الأعمال" }, { en: "Stakeholder reporting", ar: "إعداد تقارير لأصحاب المصلحة" }] }
    ] }
  ],

  // 7. ABOUT / نبذة
  about: [
    { en: "I work across business analysis and data engineering at Mismar. On the analysis side, I use automotive sales and operations data to spot demand trends and support pricing decisions. I build reports and dashboards that help service centers track their KPIs, and I validate the data that goes into monthly stakeholder reports.", ar: "أعمل في مسمار في تحليل الأعمال وهندسة البيانات. في جانب التحليل أستخدم بيانات المبيعات والعمليات في قطاع السيارات لفهم اتجاهات الطلب ودعم قرارات التسعير. وأبني تقارير ولوحات تساعد مراكز الخدمة على متابعة مؤشرات الأداء، وأتحقق من البيانات التي تُستخدم في التقارير الشهرية لأصحاب المصلحة." },
    { en: "On the engineering side, I use SQL and Python to design and maintain data pipelines for business intelligence and operational reporting. Before taking on these roles, I managed daily spare parts operations at Mismar and led inventory improvements aimed at reducing stockouts and clearing workflow bottlenecks.", ar: "في جانب الهندسة أستخدم SQL وPython لتصميم خطوط معالجة البيانات وصيانتها لدعم ذكاء الأعمال والتقارير التشغيلية. وقبل تولّي هذين الدورين، أدرت عمليات قطع الغيار اليومية في مسمار وقدت تحسينات في إدارة المخزون بهدف تقليل نفاد الأصناف ومعالجة نقاط التعطّل." },
    { en: "I founded Barakat Analytics and still teach there. I’ve trained more than 2,500 students in data analytics through hands-on projects using Excel, SQL, Power BI, and Python. I’m open to remote roles only, working with Gulf or international teams in business analysis, data engineering, or BI.", ar: "أسست Barakat Analytics وما زلت أدرّس فيها. درّبت أكثر من 2,500 طالب على تحليل البيانات من خلال مشروعات تطبيقية باستخدام Excel وSQL وPower BI وPython. أبحث عن فرص عمل عن بُعد فقط مع فرق خليجية أو دولية في تحليل الأعمال أو هندسة البيانات أو ذكاء الأعمال." }
  ],

  // 8. EDUCATION, AWARDS, CERTIFICATIONS & LANGUAGES / التعليم والجوائز والشهادات واللغات
  credentials: {
    education: {
      degree: { en: "Bachelor’s degree in Computer Science and Artificial Intelligence", ar: "بكالوريوس علوم الحاسب والذكاء الاصطناعي" },
      school: { en: "Beni-Suef University, Egypt", ar: "جامعة بني سويف، مصر" },
      date: { en: "Expected graduation: July 2028", ar: "التخرج المتوقع: يوليو 2028" }
    },
    awards: [
      { name: { en: "Scientific Activity Excellence Award", ar: "جائزة التميز في النشاط العلمي" }, date: { en: "Oct 2025", ar: "أكتوبر 2025" }, detail: { en: "Beni-Suef University. Recognized for research and innovation contributions in the 2024–2025 academic year.", ar: "جامعة بني سويف. تكريم عن المساهمات في البحث والابتكار في العام الجامعي 2024–2025." } },
      { name: { en: "Second Place, First National Forum for Sustainable Innovation", ar: "المركز الثاني في الملتقى الوطني الأول للابتكار المستدام" }, date: { en: "Aug 2025", ar: "أغسطس 2025" }, detail: { en: "Tanta University. A research project ranked second among participating Egyptian public and private universities.", ar: "جامعة طنطا. حصل المشروع البحثي على المركز الثاني بين الجامعات الحكومية والخاصة المصرية المشاركة." } },
      { name: { en: "First Place, Arab World Level", ar: "المركز الأول على مستوى الوطن العربي" }, date: { en: "Feb 2025", ar: "فبراير 2025" }, detail: { en: "Egypt International Science and Technology Fair (EISTEF). Awarded for the participating innovation project.", ar: "معرض مصر الدولي للعلوم والتكنولوجيا (EISTEF). الجائزة عن مشروع الابتكار المشارك." } }
    ],
    certifications: [
      { issuer: "IBM", name: { en: "AI Engineering Professional Certificate", ar: "الشهادة المهنية في هندسة الذكاء الاصطناعي" }, date: { en: "Oct 2026", ar: "أكتوبر 2026" } },
      { issuer: "ITIDA Gigs", name: { en: "Data Analytics Freelancing Program", ar: "برنامج العمل الحر في تحليل البيانات" }, date: { en: "Jan 2026", ar: "يناير 2026" } },
      { issuer: "eyouth", name: { en: "Data Analysis, Power BI, Excel, and Data Analysis Awareness", ar: "تحليل البيانات وPower BI وExcel والتوعية بتحليل البيانات" }, date: { en: "Dec 2025", ar: "ديسمبر 2025" } },
      { issuer: "365 Data Science", name: "SQL", date: { en: "Nov 2025", ar: "نوفمبر 2025" } },
      { issuer: "IBM", name: { en: "Databases and SQL for Data Science with Python", ar: "قواعد البيانات وSQL لعلوم البيانات باستخدام Python" }, date: { en: "Sep 2025", ar: "سبتمبر 2025" } },
      { issuer: "NTI", name: { en: "Data Analytics Summer Training", ar: "التدريب الصيفي في تحليل البيانات" }, date: { en: "Sep 2025", ar: "سبتمبر 2025" } },
      { issuer: "MCIT / DEPI", name: { en: "Power BI Engineer Program", ar: "برنامج مهندس Power BI" }, date: { en: "May 2025", ar: "مايو 2025" } }
    ],
    languages: [
      { name: { en: "Arabic", ar: "العربية" }, level: { en: "Fluent", ar: "طلاقة" } },
      { name: { en: "English", ar: "الإنجليزية" }, level: { en: "Professional working proficiency", ar: "إجادة مهنية للعمل" } },
      { name: { en: "French", ar: "الفرنسية" }, level: { en: "Intermediate", ar: "مستوى متوسط" } }
    ]
  },

  // 9. OTHER EXPERIENCE / خبرات أخرى
  otherRoles: [
    { organization: "micro1", title: { en: "Business Analyst", ar: "محلل أعمال" }, date: { en: "Jun 2026 to present · Remote", ar: "يونيو 2026 حتى الآن · عن بُعد" }, detail: { en: "Deliver scoped analytics projects for clients through the micro1 platform.", ar: "أنفّذ للعملاء مشروعات تحليل بيانات محددة النطاق عبر منصة micro1." } },
    { organization: { en: "Beni-Suef University", ar: "جامعة بني سويف" }, title: { en: "Data Analytics Lecturer", ar: "محاضر في تحليل البيانات" }, date: { en: "Jul 2026", ar: "يوليو 2026" }, detail: { en: "Delivered data analytics lectures for the Faculty of Graduate Studies for Advanced Sciences as part of the Job Market Readiness Initiative.", ar: "قدّمت محاضرات في تحليل البيانات لكلية الدراسات العليا للعلوم المتقدمة ضمن مبادرة التأهيل لسوق العمل." } },
    { organization: { en: "Future Academy", ar: "أكاديمية المستقبل" }, title: { en: "Data Analytics Lecturer", ar: "محاضر في تحليل البيانات" }, date: { en: "May 2026", ar: "مايو 2026" } },
    { organization: { en: "Al-Walaa Academy for Science and Technology", ar: "أكاديمية الولاء للعلوم والتكنولوجيا" }, title: { en: "Data Analytics Lecturer", ar: "محاضر في تحليل البيانات" }, date: { en: "Dec 2025", ar: "ديسمبر 2025" }, detail: { en: "Delivered professional training in data analytics and business intelligence.", ar: "قدّمت تدريبًا مهنيًا في تحليل البيانات وذكاء الأعمال." } }
  ],

  // 10. SERVICES / الخدمات
  services: [
    { name: { en: "BI dashboards", ar: "لوحات ذكاء الأعمال" }, detail: { en: "Build interactive Power BI dashboards so your team can track KPIs and explore trends without requesting a new report each time.", ar: "أبني لوحات Power BI تفاعلية تساعد فريقك على متابعة مؤشرات الأداء واستكشاف الاتجاهات دون طلب تقرير جديد في كل مرة." } },
    { name: { en: "SQL & data pipelines", ar: "SQL وخطوط معالجة البيانات" }, detail: { en: "Build SQL and Python pipelines, clean and validate source data, and set up a reporting layer for recurring reports.", ar: "أبني خطوط معالجة باستخدام SQL وPython، وأنظّف بيانات المصادر وأتحقق منها، وأجهّز طبقة بيانات للتقارير الدورية." } },
    { name: { en: "Sales & pricing analysis", ar: "تحليل المبيعات والتسعير" }, detail: { en: "Analyze sales and demand trends to give your team evidence for pricing decisions.", ar: "أحلّل اتجاهات المبيعات والطلب حتى يستند فريقك إلى البيانات عند اتخاذ قرارات التسعير." } },
    { name: { en: "Inventory & operations analysis", ar: "تحليل المخزون والعمليات" }, detail: { en: "Review inventory and daily workflows to identify stockout risks and bottlenecks.", ar: "أراجع المخزون وسير العمل اليومي لتحديد مخاطر نفاد الأصناف ونقاط التعطّل." } },
    { name: { en: "Data training", ar: "التدريب على تحليل البيانات" }, detail: { en: "Teach SQL, Power BI, and Python through hands-on data projects for students and professionals.", ar: "أدرّس SQL وPower BI وPython للطلاب والمهنيين من خلال مشروعات تطبيقية على البيانات." } }
  ],

  // 11. WORKING WITH OTHERS / مهارات العمل مع الآخرين
  workingSkills: [
    { name: { en: "Communicating with stakeholders", ar: "التواصل مع أصحاب المصلحة" }, detail: { en: "Prepare monthly stakeholder reports from validated data and give service center teams a clear view of their KPIs.", ar: "أعدّ تقارير شهرية لأصحاب المصلحة من بيانات مُراجَعة، وأقدّم لفرق مراكز الخدمة صورة واضحة عن مؤشرات أدائها." } },
    { name: { en: "Coordinating across teams", ar: "التنسيق بين الفرق" }, detail: { en: "Coordinated daily spare parts operations and work with business and technical teams on data workflows and reporting.", ar: "نسّقت عمليات قطع الغيار اليومية، وأعمل مع الفرق الفنية وفرق الأعمال على سير عمل البيانات والتقارير." } },
    { name: { en: "Teaching technical topics", ar: "شرح الموضوعات التقنية" }, detail: { en: "Teach data skills through practical projects and have delivered data analytics lectures in university and academy settings.", ar: "أدرّس مهارات البيانات عبر مشروعات تطبيقية وقدّمت محاضرات في تحليل البيانات في الجامعة والأكاديميات." } }
  ],

  // 12. PAGE LABELS / عناوين وأزرار الصفحة
  labels: {
    skip: { en: "Skip to content", ar: "الانتقال إلى المحتوى" },
    work: { en: "Projects", ar: "المشروعات" }, experience: { en: "Experience", ar: "الخبرة" },
    stack: { en: "Skills", ar: "المهارات" }, contact: { en: "Contact", ar: "التواصل" },
    view: { en: "Explore projects", ar: "تصفّح المشروعات" },
    cv: { en: "Download CV", ar: "تحميل السيرة الذاتية" }, email: { en: "Email me", ar: "راسلني بالبريد" },
    system: { en: "FROM INPUT TO INSIGHT", ar: "من مصدر البيانات إلى القرار" },
    workHeading: { en: "Selected projects", ar: "مشروعات مختارة" },
    workIntro: { en: "What I built and what each project made possible.", ar: "ما بنيته والنتيجة التي أتاحها كل مشروع." },
    result: { en: "Outcome", ar: "النتيجة" }, link: { en: "Open project", ar: "فتح المشروع" },
    expHeading: { en: "Experience & teaching", ar: "الخبرة والتدريس" },
    stackHeading: { en: "Technical skills", ar: "المهارات التقنية" },
    contactHeading: { en: "Let’s talk data.", ar: "لنتحدّث عن البيانات." },
    about: { en: "About", ar: "نبذة" }, aboutHeading: { en: "What I do", ar: "ماذا أعمل؟" },
    credentials: { en: "Background", ar: "المؤهلات" }, credentialsHeading: { en: "Education & credentials", ar: "التعليم والمؤهلات" },
    education: { en: "Education", ar: "التعليم" }, awards: { en: "Honors & awards", ar: "التكريم والجوائز" },
    certifications: { en: "Certifications", ar: "الشهادات" }, languages: { en: "Languages", ar: "اللغات" },
    portrait: { en: "PORTRAIT", ar: "الصورة الشخصية" }, servicesFigure: { en: "WHAT I DELIVER", ar: "ما أقدّمه" }, photoPending: { en: "Photo to be added", ar: "الصورة ستُضاف لاحقًا" },
    services: { en: "Services", ar: "الخدمات" }, serviceHeading: { en: "What I can help with", ar: "كيف أقدر أساعدك؟" },
    serviceIntro: { en: "Available for remote projects and training.", ar: "متاح للمشروعات والتدريب عن بُعد." },
    workingHeading: { en: "How I work with people", ar: "كيف أعمل مع الآخرين" },
    back: { en: "Back to top", ar: "العودة إلى الأعلى" }
  }
};
