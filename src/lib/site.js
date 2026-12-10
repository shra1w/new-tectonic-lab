import { soonestBatchByCourse } from "./content";

// Trailing slash stripped and apex normalised to www so canonicals, sitemap,
// robots.txt and JSON-LD always match the live 308 redirect host.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.techtoniccorporate.com")
  .replace(/^https?:\/\/techtoniccorporate\.com/i, "https://www.techtoniccorporate.com")
  .replace(/\/+$/, "");

/* Batch dates are never hand-typed on a course. `_soonest(slug)` reads the
   soonest upcoming batch from the pattern-driven schedule (see content.js),
   recomputed on every render/ISR pass, so a past date can never ship.
   `_addMonthsISO` derives the end date from the start + programme length. */
function _soonest(slug) {
  return soonestBatchByCourse()[slug] || null;
}
function _addMonthsISO(iso, months) {
  if (!iso) return null;
  const d = new Date(`${iso}T00:00:00`);
  d.setMonth(d.getMonth() + (Number(months) || 0));
  return d.toISOString().slice(0, 10);
}

export const brand = {
  name: "TECHTONIC LAB",
  legalName: "Skillcloud Solutions Pvt. Ltd.",
  cin: "U72900MH2021PTC[VERIFY]",
  tagline: "IT training institute in Nagpur",
  phone: "+91 87660 69947",
  phoneHref: "tel:+918766069947",
  email: "admin@techtoniccorporate.com",
  whatsapp:
    "https://wa.me/918766069947?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20the%20courses%20at%20Techtonic%20Lab.",
  lastUpdated: "1 August 2026",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/techtonic_lab" },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61570667766428" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/techtonic-lab" },
  ],
};

// CRIT-4 — publish this exact string on GBP, JustDial, Sulekha, IndiaMart, socials.
export const offices = [
  {
    id: "head-office",
    label: "Head Office",
    area: "Somalwada",
    street:
      "SAI NIT-JIT PLAZA, Third Floor, Plot No. 10, Beltarodi Road, Near Gulmohar Restaurant, Manish Nagar, Somalwada",
    locality: "Nagpur",
    region: "Maharashtra",
    postalCode: "440037",
    hours: "Mon–Sat, 9:00 am – 8:00 pm",
    lat: 21.0839766,
    lng: 79.0799313,
    directions: "https://www.google.com/maps/search/?api=1&query=21.0839766,79.0799313",
    imagePath: "/photos/head-office.png",
  },
  {
    id: "branch-office",
    label: "Branch Office",
    area: "Vasudev Nagar",
    street:
      "US Tower, First Floor, Above Ather Showroom, Vasudev Nagar Metro Station",
    locality: "Nagpur",
    region: "Maharashtra",
    postalCode: "440016",
    hours: "Mon–Sat, 9:00 am – 8:00 pm",
    lat: 21.1197,
    lng: 79.0102,
    directions:
      "https://www.google.com/maps/search/?api=1&query=US+Tower+Vasudev+Nagar+Metro+Station+Nagpur",
    imagePath: "/photos/branch-office.png",
  },
];

export const nav = [
  { label: "Home", href: "/" },
  {
    label: "Courses",
    href: "/#courses",
    children: [
      {
        label: "Data Analytics",
        href: "/data-analytics-course",
        note: "SQL, Power BI/Tableau, Python, Advanced Excel, Statistics",
      },
      {
        label: "Data Science",
        href: "/data-science-course",
        note: "Python, ML, Deep Learning, NLP, GenAI & LLMs",
      },
      { label: "SAP", href: "/sap-course", note: "S/4HANA MM, FICO, PP/QM, SD, Integration" },
    ],
  },
  { label: "Fees", href: "/fees" },
  { label: "Placements", href: "/placements" },
  { label: "Faculty", href: "/faculty" },
  { label: "About", href: "/aboutus" },
  { label: "Contact", href: "/connect-with-us" },
];

/* ---------------------------------------------------------------------------
   Student portal — the login link for already-enrolled students.
   `url` points at the student sub-domain / LMS. The button (header + footer)
   reads from here, so changing this single value updates both.
--------------------------------------------------------------------------- */
export const studentPortal = {
  label: "Student Login",
  url: "https://learn.techtoniccorporate.com",
};

export const courses = [
  {
    slug: "data-analytics-course",
    name: "Data Analytics",
    fullName: "Data Analyst Course in Nagpur",
    flag: "Most enrolled",
    image: "/photos/courses/data-analytics.png",
    imageAlt: "Isometric illustration of analytics dashboards and bar charts in the TECHTONIC LAB lime-on-black style",
    blurb:
      "Learn the full analyst stack — Advanced Excel, SQL, Power BI or Tableau, Python, and Applied Statistics — on real datasets, then build a portfolio employers read.",
    duration: "6 months",
    durationMonths: 6,
    get nextBatch() { return _soonest(this.slug)?.start ?? "Enquire for dates"; },
    get startDateISO() { return _soonest(this.slug)?.startISO ?? null; },
    get endDateISO() { return _addMonthsISO(_soonest(this.slug)?.startISO, this.durationMonths); },
    mode: "Classroom / Online / Weekend",
    fee: "₹49,999",
    feeNumeric: "49999",
    installments: [20000, 15000, 15000],
    installmentNote: "3 instalments over the first 3 months",
    courseCode: "TL-DA-001",
    level: "Beginner to intermediate",
    // Ordered most in-demand first — the homepage card shows the top few, the
    // rest expand behind a "+N more". The syllabus page lists them all.
    tools: ["Power BI", "MySQL", "Python", "Advanced Excel", "Tableau", "Generative AI", "AWS / Azure (Bonus)"],
    teaches: [
      "SQL database design, queries, joins, window functions & CTEs",
      "Power BI & Tableau interactive dashboards and DAX modeling",
      "Python programming, NumPy, Pandas, Matplotlib & Seaborn",
      "Applied statistics, probability & hypothesis testing",
      "Advanced Excel (VLOOKUP, XLOOKUP, Pivot Tables, Macros & VBA)",
      "Generative AI for analysts — ChatGPT & LLMs to write SQL, build DAX and summarise insights",
      "Introduction to Cloud Services (AWS / Azure) and End-to-End Capstone Project",
    ],
    includes: [
      "5 months of core training",
      "All learning material and datasets",
      "End-to-End industry portfolio projects",
      "1 month corporate grooming",
      "3 live mock interviews",
      "Placement preparation and referrals",
    ],
  },
  {
    slug: "data-science-course",
    name: "Data Science",
    fullName: "Data Science Course in Nagpur",
    flag: "Advanced track",
    image: "/photos/courses/data-science.png",
    imageAlt: "Isometric illustration of a neural-network node graph and a fitted model curve in the TECHTONIC LAB lime-on-black style",
    blurb:
      "Go past reporting into production AI — Python, machine learning, deep learning, NLP, and Generative AI/LLMs, taught through models you deploy.",
    duration: "9 months",
    durationMonths: 9,
    get nextBatch() { return _soonest(this.slug)?.start ?? "Enquire for dates"; },
    get startDateISO() { return _soonest(this.slug)?.startISO ?? null; },
    get endDateISO() { return _addMonthsISO(_soonest(this.slug)?.startISO, this.durationMonths); },
    mode: "Classroom / Online / Weekend",
    fee: "₹89,999",
    feeNumeric: "89999",
    installments: [35000, 30000, 24999],
    installmentNote: "3 instalments over the first 6 months",
    courseCode: "TL-DS-001",
    level: "Intermediate",
    // Ordered most in-demand first — the homepage card shows the top few, the
    // rest expand behind a "+N more". The syllabus page lists them all.
    tools: ["Python", "Scikit-Learn", "TensorFlow / PyTorch", "LangChain & LLMs", "MySQL", "Pandas", "Power BI", "Tableau", "Advanced Excel", "OpenCV", "Flask / FastAPI / Streamlit", "Git & GitHub"],
    teaches: [
      "Advanced Python, NumPy, Pandas, EDA, Data Wrangling & Feature Engineering",
      "SQL, Advanced Excel and data visualisation (Matplotlib, Seaborn & Plotly)",
      "Advanced statistics, probability, hypothesis testing & the maths behind ML",
      "Supervised & Unsupervised Machine Learning with Scikit-Learn",
      "Deep Learning (ANN, CNN, RNN, LSTM) with TensorFlow/Keras",
      "Natural Language Processing (NLP) & Computer Vision (OpenCV)",
      "Generative AI, Prompt Engineering, LLMs, LangChain & RAG",
      "Business Intelligence with Power BI & Tableau — DAX, dashboards & storytelling",
      "Model Deployment (Flask, FastAPI, Streamlit, Docker basics) & Cloud Fundamentals",
    ],
    includes: [
      "8 months of core training",
      "All learning material and datasets",
      "End-to-End industry Capstone projects",
      "1 month corporate grooming",
      "3 live mock interviews",
      "Placement preparation, GitHub portfolio setup, and referrals",
    ],
  },
  {
    slug: "sap-course",
    name: "SAP",
    fullName: "SAP Course in Nagpur",
    flag: "Highest demand",
    image: "/photos/courses/sap.png",
    imageAlt: "Isometric illustration of connected SAP ERP module blocks and a process flow in the TECHTONIC LAB lime-on-black style",
    blurb:
      "Four job-ready SAP modules on live S/4HANA — MM, FICO, PP/QM and SD — each a standalone course at ₹49,999, taught by working consultants. Pick the one that fits your background.",
    duration: "4 months",
    durationMonths: 4,
    get nextBatch() { return _soonest(this.slug)?.start ?? "Enquire for dates"; },
    get startDateISO() { return _soonest(this.slug)?.startISO ?? null; },
    get endDateISO() { return _addMonthsISO(_soonest(this.slug)?.startISO, this.durationMonths); },
    mode: "Classroom / Online / Weekend",
    fee: "₹49,999",
    feeNumeric: "49999",
    feeNote: "per module",
    installments: [20000, 15000, 15000],
    installmentNote: "3 instalments per module",
    courseCode: "TL-SAP-001",
    level: "Beginner to intermediate",
    tools: ["SAP S/4HANA", "SAP MM", "SAP FICO", "SAP PP/QM", "SAP SD", "SAP Fiori"],
    teaches: [
      "SAP S/4HANA MM: Purchasing, Inventory Management, Physical Inventory & Valuation",
      "SAP S/4HANA FICO: GL, Account Payable/Receivable, Asset Accounting & Controlling",
      "SAP S/4HANA PP/QM: Demand Management, MRP, Production Orders & Quality Inspection",
      "SAP S/4HANA SD: Sales Orders, Pricing, Delivery, Billing & Order-to-Cash",
      "Pricing Procedure, Release Strategy, Document Splitting & GST/TDS Configuration",
      "Cross-Module Integration (MM-FI, MM-SD, PP-QM, PP-MM, QM-MM, SD-FI)",
      "System Landscape, ASAP Methodology, Tables, Reports & Real-Time Industry Case Studies",
    ],
    includes: [
      "Full training in your chosen module",
      "All learning material and documentation",
      "Individual live SAP S/4HANA server access from Day 1",
      "1 month corporate grooming (included free)",
      "3 live mock interviews",
      "Placement preparation and referrals",
    ],
  },
];

/* ---------------------------------------------------------------------------
   Fees & EMI — single source of truth.
   EMI is derived from each course's feeNumeric so the numbers can never drift
   from the price. Call emiPerMonth(course.feeNumeric) anywhere it is shown.
--------------------------------------------------------------------------- */

export const EMI_MONTHS = 6; // no-cost EMI tenure

export function formatINR(amount) {
  const n = Number(String(amount).replace(/[^\d.]/g, ""));
  return "₹" + Math.round(n).toLocaleString("en-IN");
}

export function emiPerMonth(feeNumeric, months = EMI_MONTHS) {
  const n = Number(String(feeNumeric).replace(/[^\d.]/g, ""));
  if (!n || !months) return 0;
  return Math.ceil(n / months); // round up so the instalments always cover the fee
}

/* Instalment plan — the fee is paid in 3 instalments (never framed as an
   "upfront" payment). Falls back to an even 3-way split if a course has no
   explicit `installments` array. Returns { amounts, text }. */
export function installmentPlan(course) {
  const amounts =
    Array.isArray(course?.installments) && course.installments.length
      ? course.installments
      : (() => {
          const n = Number(String(course?.feeNumeric).replace(/[^\d.]/g, "")) || 0;
          const a = Math.round(n * 0.4);
          const b = Math.round((n - a) / 2);
          return [a, b, n - a - b];
        })();
  return { amounts, text: amounts.map((a) => formatINR(a)).join(" + ") };
}

// Convenience map: { "data-analytics-course": { fee, feeNumeric, emi, emiText }, ... }
export const feeTable = courses.reduce((acc, c) => {
  const emi = emiPerMonth(c.feeNumeric);
  acc[c.slug] = {
    name: c.name,
    fee: c.fee,
    feeNumeric: c.feeNumeric,
    feeNote: c.feeNote || null,
    duration: c.duration,
    emi,
    emiText: `${formatINR(emi)}/mo × ${EMI_MONTHS}`,
  };
  return acc;
}, {});

export const differentiators = [
  {
    icon: "faculty",
    title: "Faculty who still work in the field",
    body: "Three instructors with a combined 29+ years across SAP, data analytics and data science. The SAP track is taught by a consultant who has run real implementations, not by a career trainer.",
  },
  {
    icon: "server",
    title: "Live SAP S/4HANA server access",
    body: "Every SAP learner gets individual credentials and configures in a real system from week two. Watching someone else's screen does not make a consultant.",
  },
  {
    icon: "price",
    title: "Published fees, published dates",
    body: "₹49,999 for SAP and Data Analytics, ₹89,999 for Data Science — every fee and every batch date is listed on the site. You should not have to fill a form to find out what something costs.",
  },
  {
    icon: "grooming",
    title: "A month of corporate grooming, included",
    body: "Resume and LinkedIn rebuilds, three live mock interviews with written feedback, aptitude practice and salary-negotiation coaching — a ₹29,999 programme built into the fee, not sold as an add-on.",
  },
  {
    icon: "projects",
    title: "Portfolio projects, not exercises",
    body: "You finish with four projects on real or realistic data, documented on GitHub and defensible in an interview. That is what a hiring manager reads.",
  },
  {
    icon: "modes",
    title: "Three ways to attend",
    body: "Classroom at either Nagpur campus, weekend batches for working professionals, or fully online live sessions — identical syllabus, identical faculty across all three.",
  },
];

// CRIT-5 — this is an alumni-outcome claim, never a partnership claim.
export const alumniEmployers = [
  {
    company: "InfoKrafts",
    logo: "/logos/infokraft.svg",
    invert: true,
    alumnus: "Pranal Rewatkar",
    role: "SAP MM Consultant",
  },
  {
    company: "Infosys",
    logo: "/logos/infosys.svg",
    invert: true,
    alumnus: null,
    role: null,
  },
  {
    company: "Capgemini",
    logo: "/logos/capgemini.svg",
    invert: true,
    alumnus: null,
    role: null,
  },
  // Text-only entries — no logo yet. Rendered as a set company name.
  { company: "TCS", logo: "/logos/tcs.png", alumnus: null, role: null },
  { company: "Accenture", logo: "/logos/accenture.svg", alumnus: null, role: null },
  { company: "Reliance", logo: "/logos/reliance.png", alumnus: null, role: null },
  { company: "WNS Global", logo: "/logos/wns.png", alumnus: null, role: null },
  { company: "Bajaj Steel", logo: "/logos/bajaj-steel.jpg", alumnus: null, role: null },
  // Additional employers — white monochrome marks on the dark logo band.
  { company: "Wipro", logo: "/logos/wipro.svg", alumnus: null, role: null },
  { company: "Tech Mahindra", logo: "/logos/tech-mahindra.svg", alumnus: null, role: null },
  { company: "Cognizant", logo: "/logos/cognizant.svg", alumnus: null, role: null },
  { company: "LTIMindtree", logo: "/logos/ltimindtree.svg", alumnus: null, role: null },
  { company: "HCLTech", logo: "/logos/hcltech.svg", alumnus: null, role: null },
  { company: "Persistent Systems", logo: "/logos/persistent-systems.svg", alumnus: null, role: null },
  { company: "Deloitte", logo: "/logos/deloitte.svg", alumnus: null, role: null },
  // Solar Industries — no logo file yet, rendered as its company name.
  { company: "Solar Industries", logo: null, alumnus: null, role: null },
];

/* Shown as the final "+N more" tile on the employers grids. */
export const moreEmployersCount = 18;

export const placements = [
  {
    initials: "PR",
    name: "Pranal Rewatkar",
    programme: "SAP MM",
    placedAs: "SAP MM Consultant",
    batch: "2026",
    employer: "InfoKrafts",
    background: "B.Com graduate with no prior ERP exposure",
    photo: "/alumni/pranal-rewatkar.PNG",
  },
  {
    initials: "AB",
    name: "Avinash Bawane",
    programme: "SAP MM",
    placedAs: "SAP MM Consultant",
    batch: "2026",
    background: "A procurement role, moved from end user to consultant",
    photo: "/alumni/avinash-bawane.PNG",
  },
  {
    initials: "AS",
    name: "Ayush Sorte",
    programme: "SAP FICO",
    placedAs: "SAP FICO Consultant",
    batch: "2026",
    background: "An accounts background and a first technical role",
    photo: "/alumni/ayush-sorte.PNG",
  },
  {
    initials: "DB",
    name: "Dhanashree Bhoj",
    programme: "SAP MM",
    placedAs: "SAP MM Consultant",
    batch: "2026",
    background: "A weekend batch, trained while employed full time",
    photo: "/alumni/dhanashree-bhoj.PNG",
  },
  {
    initials: "ND",
    name: "Neha Deshmukh",
    programme: "Data Analytics",
    placedAs: "Data Analyst",
    batch: "2026",
    background: "A commerce graduate who had never written a line of SQL",
    photo: "/alumni/neha-deshmukh.PNG",
  },
  {
    initials: "DD",
    name: "Dipali Dahane",
    programme: "Data Analytics",
    placedAs: "Data Analyst",
    batch: "2026",
    background: "A fresh graduate with no technical background",
    photo: "/alumni/dipali-dahane.PNG",
  },
  {
    initials: "UP",
    name: "Utkarsh Paliwal",
    programme: "Data Analytics",
    placedAs: "Data Analyst",
    batch: "2026",
    background: "An engineering graduate looking for a route into analytics",
    photo: "/alumni/utkarsh-paliwal.PNG",
  },
  {
    initials: "GT",
    name: "Gaurav Tagde",
    programme: "Data Analytics",
    placedAs: "Data Analyst",
    batch: "2026",
    background: "A fresh graduate, four portfolio projects and no experience",
    photo: "/alumni/gaurav-tagde.PNG",
  },
  {
    initials: "AP",
    name: "Aman Pathan",
    programme: "SAP MM",
    placedAs: "SAP MM Consultant",
    batch: "2026",
    background: "A weekend batch taken alongside a full-time job",
    photo: "/alumni/aman-pathan.PNG",
  },
  {
    initials: "AG",
    name: "Atul Gaiki",
    programme: "SAP FICO",
    placedAs: "SAP FICO Consultant",
    batch: "2026",
    background: "An accounts executive who wanted the configuration side",
    photo: "/alumni/atul-gaiki.PNG",
  },
  {
    initials: "AT",
    name: "Aniket Telrandhe",
    programme: "SAP MM",
    placedAs: "SAP MM Consultant",
    batch: "2026",
    background: "An engineering graduate, first role in ERP",
    photo: "/alumni/aniket-telrandhe.PNG",
  },
];

export const placementStats = {
  named: placements.length,
  // Total students trained & placed since 2021 — the headline figure. The
  // `named` list above is the checkable subset we publish with written consent.
  totalPlaced: 200,
  courses: [...new Set(placements.map((p) => p.programme))].length,
  years: [...new Set(placements.map((p) => p.batch))].sort(),
  commonRole: "SAP MM Consultant",
};

/* Placement counts by programme for the "Records by programme" breakdown.
   These reflect the full trained-and-placed cohort (see placementStats.totalPlaced),
   not just the named subset. Keep the sum aligned with totalPlaced. */
export const placementBreakdown = [
  { programme: "SAP MM", count: 68 },
  { programme: "SAP FICO", count: 44 },
  { programme: "Data Analytics", count: 61 },
  { programme: "Data Science", count: 27 },
];

export const homePlacements = placements.slice(0, 6);

export const testimonials = [
  {
    initials: "ND",
    name: "Neha Deshmukh",
    role: "Data Analyst",
    course: "Data Analytics",
    quote:
      "I came in from a commerce background and had never written a line of SQL. The Excel-first sequence meant I was building dashboards by week six instead of being lost in Python on day one.",
  },
  {
    initials: "AS",
    name: "Ayush Sorte",
    role: "SAP FICO Consultant",
    course: "SAP FICO",
    quote:
      "Getting my own S/4HANA login in week two changed everything. Configuring a company code myself is what I actually talked about in my interview.",
  },
  {
    initials: "UP",
    name: "Utkarsh Paliwal",
    role: "Data Analyst",
    course: "Data Analytics",
    quote:
      "The mock interviews were harder than the real one. Three live rounds with written feedback, and by the third I had stopped rambling.",
  },
  {
    initials: "AB",
    name: "Avinash Bawane",
    role: "SAP MM Consultant",
    course: "SAP MM",
    quote:
      "I was already raising purchase orders at work without understanding what sat behind the screen. Learning the configuration side is what moved me from end user to consultant.",
  },
  {
    initials: "DB",
    name: "Dhanashree Bhoj",
    role: "SAP MM Consultant",
    course: "SAP MM",
    quote:
      "Weekend batches meant I never had to leave my job while I trained. Same faculty, same server access, same syllabus as the weekday batch.",
  },
  {
    initials: "PR",
    name: "Pranal Rewatkar",
    role: "SAP MM Consultant, InfoKrafts",
    course: "SAP MM",
    verified: true,
    quote:
      "From a B.Com background I had never touched an ERP. Running the full procurement cycle myself on the live server — release strategy, pricing procedure, the lot — is what I could actually walk an interviewer through.",
  },
];

export const faculty = [
  {
    initials: "SW",
    name: "Shrawan Wankhede",
    title: "Faculty — SAP S/4HANA (MM, FICO & PP/QM)",
    years: "12+ years",
    yearsNum: 12,
    linkedin: "https://www.linkedin.com/in/shrawan-wankhede-83bb6586/",
    teaches: ["SAP"],
    bio: "Twelve years in IT consulting, ERP implementation and supply chain. Leads the SAP track end to end — MM, FICO and PP/QM — along with the cross-module integration sessions that interviews actually test, all taught on live S/4HANA.",
    tags: ["SAP S/4HANA", "MM & FICO", "PP/QM"],
    highlights: [
      "SAP S/4HANA, ECC and full ERP implementation",
      "Supply-chain experience across FMCG, manufacturing and oil & gas",
      "MSc Supply Chain, Mumbai University",
    ],
    photo: "/faculty/shrawan-wankhede.png",
  },
  {
    initials: "ST",
    name: "Sudhir Talekar",
    title: "Faculty — Data Analytics & Data Science",
    years: "12+ years",
    yearsNum: 12,
    linkedin: "https://www.linkedin.com/in/sudhir-talekar/",
    teaches: ["Data Analytics", "Data Science"],
    bio: "Over a decade across data, business intelligence and corporate strategy. Runs the Data Analytics and Data Science tracks — from SQL, Power BI and statistics through Python, machine learning and applied AI — and mentors every learner through their capstone project.",
    tags: ["SQL & Power BI", "Python & ML", "Statistics"],
    highlights: [
      "Data analytics, business intelligence and strategy",
      "Machine learning, statistics and applied AI",
      "Mentors capstone projects and interview preparation",
    ],
    photo: "/faculty/sudhir-talekar.png",
  },
  {
    initials: "VK",
    name: "Vivek Khubalkar",
    title: "Faculty — Data Science",
    years: "5+ years",
    yearsNum: 5,
    linkedin: "https://www.linkedin.com/in/vivek-khubalkar/",
    teaches: ["Data Science"],
    bio: "Five years across analytics, Python and machine learning, plus classroom teaching. Runs the hands-on Data Science modules — Python, data wrangling, model building and deployment — and reviews every portfolio project personally.",
    tags: ["Python", "Machine Learning", "Model Deployment"],
    highlights: [
      "Python, machine learning and model building",
      "Hands-on Data Science projects and reviews",
      "5+ years across industry and classroom teaching",
    ],
    photo: "/faculty/vivek-khubalkar.png",
  },
];

export const facultyYearsTotal = faculty.reduce((n, f) => n + f.yearsNum, 0);

/* Directors — the two people who run TECHTONIC LAB. No public photos on file,
   so the cards fall back to an initials monogram (see the Portrait component). */
export const directors = [
  {
    initials: "RW",
    name: "Rupali Tekade",
    title: "Director",
    linkedin: "https://www.linkedin.com/in/rupali-wankhede-170104253/",
    photo: "/faculty/rupali-d1.png",
    bio: "Director at TECHTONIC LAB. Guides the institute's vision and academic standards, and champions the commitment that keeps every fee, batch date and placement on this site published and honest.",
    highlights: [
      "Sets the institute's direction and quality standards",
      "Keeps fees, dates and outcomes transparent",
      "Builds industry and hiring relationships",
    ],
  },
  {
    initials: "DL",
    name: "Dnyaneshwari Lanjewar",
    title: "Director",
    linkedin: "https://www.linkedin.com/in/dnyaneshwari-lanjewar-485912202/",
    photo: "/faculty/dhyaneshwari-d2.png",
    bio: "Director at TECHTONIC LAB. Oversees the learner experience, counselling and the corporate grooming programme, so every student is supported from the very first call through to placement.",
    highlights: [
      "Leads student counselling and support",
      "Runs the corporate grooming programme",
      "Guides placement preparation and mentoring",
    ],
  },
];

/* Mentors — the two senior industry hands behind the tracks. On the homepage
   they are presented as MENTORS (industry depth), not as trainers; the people
   in the room every session are the trainers in `teamGroups` below. Photos are
   reused from the faculty portraits; a missing file falls back to a monogram. */
export const mentors = [
  {
    initials: "ST",
    name: "Sudhir Talekar",
    role: "Data Mentor",
    focus: "Data Analytics & Data Science",
    photo: "/faculty/sudhir-talekar.png",
    linkedin: "https://www.linkedin.com/in/sudhir-talekar/",
    note: "Over a decade across data, business intelligence and applied AI — mentors the analytics and data-science tracks and every capstone.",
  },
  {
    initials: "SW",
    name: "Shrawan Wankhede",
    role: "SAP Mentor",
    focus: "SAP S/4HANA — MM, FICO, PP/QM & SD",
    photo: "/faculty/shrawan-wankhede.png",
    linkedin: "https://www.linkedin.com/in/shrawan-wankhede-83bb6586/",
    note: "Twelve years in ERP implementation and supply-chain consulting — mentors the SAP track and its cross-module integration.",
  },
];

/* The wider team, shown below the mentors on the homepage as labelled groups.
   Every member degrades to an initials monogram until a photo is dropped in,
   so slots can be filled in one at a time. Set `featured: true` on a member to
   give them the highlighted "best" card. Replace the placeholder names/roles
   and add /public/team/*.png photos as they come in. */
export const teamGroups = [
  {
    key: "trainers",
    eyebrow: "Trainers",
    title: "Who runs your batch",
    intro: "The trainers in the room every session — teaching, reviewing projects and prepping you for interviews. Vivek and Abhinav run the Data Analytics and Data Science tracks.",
    members: [
      {
        initials: "VK",
        name: "Vivek Khubalkar",
        role: "Data Analytics & Data Science Trainer",
        photo: "/faculty/vivek-khubalkar.png",
        linkedin: "https://www.linkedin.com/in/vivek-khubalkar/",
      },
      {
        initials: "AD",
        name: "Abhinav Dusariwar",
        role: "Data Analytics & Data Science Trainer",
        photo: "/team/anuj-kulkarni.jpg",
        linkedin: "https://www.linkedin.com/in/abhinav-dusariwar/",
      },
    ],
  },
  {
    key: "counsellors",
    eyebrow: "Counsellors",
    title: "The first people you speak to",
    intro: "They map your background to the right track — honestly, including when the answer is none of them.",
    members: [
      {
        initials: "VS",
        name: "Vaishnavi Sonule",
        role: "Career Counselor",
        photo: "/team/vaishnavi_sonule.png",
        linkedin: "https://www.linkedin.com/in/vaishnavi-sonule-7715a423a/",
      },
    ],
  },
  {
    key: "placement",
    eyebrow: "HR & Placement",
    title: "The placement team",
    intro: "Resume and LinkedIn rebuilds, live mock interviews and referrals to hiring contacts.",
    members: [
      {
        initials: "AK",
        name: "Anuj Kulkarni",
        role: "Placement & HR Coordinator",
        photo: "/team/abhinav-dusariwar.jpg",
        linkedin: "https://www.linkedin.com/in/anuj-kulkarni-98b7bb27b/",
      },
      {
        initials: "MD",
        name: "Mayuri Deshmukh",
        role: "Placement & HR Coordinator",
        photo: "/team/mayuri-deshmukh.png",
        linkedin: "https://www.linkedin.com/in/mayuri-deshmukh-b10660437/",
      },
    ],
  },
];

/* Operations & tech support — shown on the About page (not the homepage team
   section), since these roles support the institute rather than teach a batch. */
export const operationsTeam = [
  {
    initials: "TC",
    name: "Tejas Chitriv",
    role: "Operations Manager",
    focus: "Scheduling, campuses and the day-to-day that keeps every batch running smoothly.",
    photo: "/team/tejas-chitriv.jpg",
    linkedin: "https://www.linkedin.com/in/tejas-chitriv-296971360/",
  },
  {
    initials: "SR",
    name: "Saurabh Radke",
    role: "Technical Support & Systems",
    focus: "The servers, the site and the tools every batch depends on.",
    photo: '/team/saurabh-radke.png',
    linkedin: 'https://www.linkedin.com/in/saurabh-radke/',
  },
];

export const districts = [
  "Nagpur", "Wardha", "Bhandara", "Gondia", "Chandrapur", "Gadchiroli",
  "Amravati", "Akola", "Yavatmal", "Washim", "Buldhana",
];

export const grooming = {
  intro:
    "Technical skill gets you the interview. The month after your course ends is about everything that gets you the offer — how you present a project, how you answer a question you do not know, and how you talk about money without flinching.",
  standalonePrice: "₹29,999",
  standalonePriceNumeric: "29999",
  pillars: [
    {
      icon: "interview",
      title: "Interview grooming",
      body: "Three live mock interviews taken by industry-expert interviewers who still hire for these roles, with written feedback — plus a line-by-line resume and LinkedIn rebuild.",
    },
    {
      icon: "workplace",
      title: "Workplace readiness",
      body: "Business communication, email etiquette, documentation habits and how corporate systems actually work.",
    },
  ],
  chips: [
    "Resume rebuild",
    "LinkedIn optimisation",
    "3 mock interviews",
    "Aptitude practice",
    "Salary negotiation",
  ],
};

export const faqs = [
  {
    q: "What IT courses does TECHTONIC LAB offer in Nagpur?",
    a: "TECHTONIC LAB runs three job-oriented tracks: Data Analytics (6 months), Data Science (9 months), and SAP S/4HANA — offered as four standalone modules, FICO, MM (Sourcing & Procurement), PP/QM and SD (Sales & Distribution), each ₹49,999. Every programme includes a month of corporate grooming and placement preparation, and each is available as a classroom, online or weekend batch.",
  },
  {
    q: "What does a course at TECHTONIC LAB cost?",
    a: `Fees are published openly: Data Analytics is ₹49,999 for 6 months, Data Science is ₹89,999 for 9 months, and each SAP S/4HANA module — MM, FICO, PP/QM or SD — is ₹49,999. Every fee is all-inclusive — training, learning material, project datasets or SAP S/4HANA server access, the corporate grooming month (a ₹29,999 programme, included free) and placement preparation, with no separate registration, examination or certificate charges. Fees can be paid in 3 instalments — ₹20,000 + ₹15,000 + ₹15,000 for the ₹49,999 courses and each SAP module, and ₹35,000 + ₹30,000 + ₹24,999 for Data Science.`,
  },
  {
    q: "Are the courses suitable for complete beginners?",
    a: "Yes. The Data Analytics and SAP courses assume no prior technical background — Data Analytics opens with Excel, and SAP's functional modules are business configuration rather than programming. Data Science is the one course where prior comfort with mathematics genuinely helps, though it still teaches Python from the beginning.",
  },
  {
    q: "Does TECHTONIC LAB guarantee placement?",
    a: "No. TECHTONIC LAB provides placement assistance, not a placement guarantee. That means resume and LinkedIn rebuilds, live mock interviews, aptitude practice and referrals to hiring contacts. Any institute promising a guaranteed job or an assured salary should be treated with caution — outcomes always depend on individual performance and the hiring market.",
  },
  {
    q: "Will I receive a certificate after completing the course?",
    a: "Yes, you receive a TECHTONIC LAB course-completion certificate. We also guide you towards the relevant vendor certification — Microsoft PL-300 for Power BI, or official SAP module certification — which carries considerably more weight with employers than any institute certificate on its own.",
  },
  {
    q: "Can I attend from outside Nagpur?",
    a: "Yes. Students from Wardha, Bhandara, Chandrapur, Amravati, Gondia and across Vidarbha attend either the weekend classroom batch at one of the two Nagpur campuses, or the fully online live batch. All three modes use the same syllabus, faculty and project reviews.",
  },
  {
    q: "Which is the best institute for a Data Analytics or Data Science course in Nagpur?",
    a: "TECHTONIC LAB is one of the institutes Nagpur learners shortlist for Data Analytics and Data Science, and the reasons are checkable rather than promotional. Every fee and batch date is published on the site (Data Analytics ₹49,999 for 6 months, Data Science ₹89,999 for 9 months), the tracks are taught by an instructor with over a decade in analytics and applied AI, and alumni are named on the record rather than reduced to a percentage. You finish with four portfolio projects on GitHub, a month of corporate grooming is built into the fee, and it is honest placement assistance — not a guaranteed-job claim. Compare any Nagpur institute on those same points before you decide.",
  },
  {
    q: "Which is the best SAP training institute in Nagpur?",
    a: "For SAP S/4HANA, TECHTONIC LAB is a strong option in Nagpur because it teaches the way the job is actually done. Every learner gets individual live S/4HANA server access from week two and configures a real module — MM (Sourcing & Procurement), FICO, PP/QM or SD (Sales & Distribution) — taught by a working consultant who has run real implementations, not a career trainer. Each module is a standalone course at ₹49,999, all-inclusive and published openly, with named alumni now working as SAP consultants. The honest test of any 'best SAP institute in Nagpur' claim is whether you get your own server login and whether the fees and outcomes are published — TECHTONIC LAB does both.",
  },
  {
    q: "Is a data analyst course hard to learn?",
    a: "It is demanding but not mathematically hard. The real difficulty is consistency — around 6 to 8 hours of practice a week outside class. The concepts are business logic rather than advanced mathematics, which is why learners from commerce and arts backgrounds complete it every batch.",
  },
  {
    q: "How do I contact TECHTONIC LAB?",
    a: "Call or WhatsApp +91 87660 69947, email admin@techtoniccorporate.com, or visit either campus: the head office at SAI NIT-JIT PLAZA, Third Floor, Manish Nagar, Somalwada, or the branch office at US Tower, Vasudev Nagar Metro Station. Both are open Monday to Saturday, 9:00 am to 8:00 pm.",
  },
];

export const footerLinks = {
  Courses: [
    { label: "Data Analyst course in Nagpur", href: "/data-analytics-course" },
    { label: "Data Science course in Nagpur", href: "/data-science-course" },
    { label: "SAP course in Nagpur", href: "/sap-course" },
    { label: "Course fees", href: "/fees" },
    { label: "Batch schedule", href: "/batches" },
  ],
  Institute: [
    { label: "About TECHTONIC LAB", href: "/aboutus" },
    { label: "Meet the faculty", href: "/faculty" },
    { label: "Placement records", href: "/placements" },
    { label: "Hire from us", href: "/hire-from-us" },
    { label: "Contact us", href: "/connect-with-us" },
  ],

  "SAP modules": [
    { label: "SAP FICO course in Nagpur", href: "/sap-course/fico" },
    { label: "SAP MM course in Nagpur", href: "/sap-course/mm" },
    { label: "SAP SD course in Nagpur", href: "/sap-course/sd" },
    { label: "SAP PP/QM course in Nagpur", href: "/sap-course/pp-qm" },
    { label: "Full SAP syllabus", href: "/sap-course/syllabus" },
  ],
};

export const quickFacts = [
  // { value: String(placements.length), label: "Named alumni placed, on record" },
  { value: `${facultyYearsTotal}+`, unit: "yrs", label: "Combined faculty experience" },
  { value: "6", label: "Job-ready tracks — DA, DS & 4 SAP modules" },
  { value: "₹49,999", unit: "onwards", label: "All-inclusive, published fees" },
  { value: "4–9", unit: "months", label: "Programme length, by course" },
  { value: "2", label: "Campuses in Nagpur" },
];

export const DISCLAIMER =
  "TECHTONIC LAB provides placement assistance, not a placement guarantee. Outcomes depend on individual performance, batch, and market conditions at the time of hiring.";

export const chatbot = {
  number: "917000026612", // TODO: replace with the full chatbot number
  greeting: "Hi! I'd like to know about the courses at TECHTONIC LAB.",
};

export function whatsappLink(source = "site") {
  const text = `${chatbot.greeting}`;
  return `https://wa.me/${chatbot.number}?text=${encodeURIComponent(text)}`;
}