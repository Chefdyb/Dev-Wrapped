// All site copy lives here. Keep every number and claim true:
// stats come from Desmond, not estimates made up for effect.

export const about = {
  intro:
    "I'm a software developer getting my hands dirty building solutions to pivotal problems. I believe getting a little better every day compounds into something huge:",
  formula: {
    left: { base: "1.01", exponent: "365" },
    right: { base: "1.00", exponent: "365" },
    ariaLabel: "1.01 to the power of 365 is greater than 1.00 to the power of 365",
  },
  closing: "I'm currently interested in quant finance, start-ups and technology.",
};

export const profile = {
  name: "Desmond Botchway",
  email: "desmondbotchway52@gmail.com",
  linkedin: "https://www.linkedin.com/in/desmond-botchway-597b8a228/",
  twitter: "https://x.com/nanayawjoojo",
  cv: "/Desmond-Botchway-CV.pdf",
  location: "Ghana",
};

// MoScore: Desmond is co-founder. The "Visit MoScore" button only appears
// once `url` is filled in.
export const moscore = {
  name: "MoScore",
  role: "Co-founder",
  tagline: "Your money. Your score. Your opportunity.",
  summary:
    "Credit scores for Ghana’s informal economy, built from mobile-money statements, so people without a bank history can apply for loans.",
  description:
    "Many people in Ghana's informal economy run their finances through mobile money but have no bank history, so lenders can't assess them. MoScore turns a person's mobile-money statement into a credit score they can use to apply for loans with financial institutions.",
  tags: ["Next.js", "React", "Tailwind CSS"],
  highlights: [
    "Pitched at Digital Assets Summit Africa 2026, Accra",
    "Final 10 at the Hackhive 2.0 hackathon",
  ],
  url: "https://moscore.grandkojo.com",
  photos: [
    { src: "/moscore/booth.jpg", alt: "Desmond and MoScore's founder in MoScore T-shirts at the summit" },
    { src: "/moscore/pitch.jpg", alt: "Desmond and MoScore's founder pitching MoScore on stage at Digital Assets Summit Africa 2026" },
  ],
  photoCredit: "Photos: WeWire",
};

export const feverdiff = {
  name: "FeverDiff AI",
  description:
    "In Ghana, malaria, typhoid, dengue and chikungunya all start with a fever and look alike early on. FeverDiff AI helps a health worker tell them apart. They enter the patient's age, region, season, fever pattern, platelet count, malaria test result and symptoms, and the app returns the most likely diagnosis with a confidence score and urgency level. It also gives a plain-language message for the patient, detailed clinical reasoning for the provider, and a probability breakdown across all four diseases.",
  tags: ["React", "Python", "FastAPI", "MedGemma", "Hugging Face"],
  codeUrl: "https://github.com/Grandkojo/feverdiff_ai",
  photos: [
    { src: "/feverdiff/workspace.png", alt: "FeverDiff AI diagnostic workspace with patient demographics, vitals, labs and symptoms" },
    { src: "/feverdiff/breakdown.png", alt: "FeverDiff AI diagnosis result showing the likely disease, confidence and urgency, a plain-language message for the patient, and clinical reasoning for the provider" },
  ],
};

export const topLanguages = ["C#", "SQL", "TypeScript / JavaScript", "Python"];

export const topTracks = [
  {
    title: "USSD Payment Report",
    artist: "C#, SQL Server, ASP.NET Web Forms, iTextSharp, EPPlus",
    about:
      "A payment report for a nonprofit membership system whose members pay their dues by mobile money over USSD. Staff see every payment with its date, amount, phone number, member and chapter, filter by status, payment type or date range, and export the results to PDF or Excel.",
  },
  {
    title: "Employee Request Workflow",
    artist: ".NET 8, EF Core, PostgreSQL, Next.js",
    about:
      "A job title change workflow for a banking-sector HR platform. HR raises one request for a single employee or several at once, the new grade fills in from the chosen title, and reviewers see current and new titles and grades side by side before approving, rejecting or deferring it.",
  },
  {
    title: "Export to Excel (Extended Mix)",
    artist: "C#, EPPlus",
    about:
      "Excel export for a membership system's chapter, field rep, regional and financial reports. Each report downloads as a spreadsheet with the same columns as its PDF, so staff can sort, filter and analyse the numbers without retyping them.",
  },
];

export const experience = [
  {
    when: "Jul 2024",
    role: "Goldman Sachs Software Engineering Virtual Experience Program",
    org: "Forage",
    points: [
      "Completed a job simulation as a Goldman Sachs governance analyst responsible for assessing IT security and suggesting improvements.",
      "Identified that the company was using an outdated password hashing algorithm by cracking passwords using Hashcat.",
      "Wrote a memo for my supervisor summarising a range of proposed uplifts to increase the company's level of password protection, including extending minimum password length and using a dedicated hashing algorithm.",
    ],
  },
  {
    when: "Jul 2024",
    role: "Bloomberg Client Engagement Job Simulation",
    org: "Forage",
    points: [
      "Completed a job simulation where I advised a hypothetical client on the appropriate Bloomberg product solution.",
      "Reviewed the client's equity investments and formulated a list of follow-up questions to better understand their needs.",
      "Researched Bloomberg's product offerings and provided recommendations to the client on a video call.",
    ],
  },
  {
    when: "Jul – Aug 2024",
    role: "Software engineering fellow",
    org: "Headstarter AI",
    points: [
      "Built and deployed five AI apps and APIs with Next.js, OpenAI, Pinecone and Stripe.",
      "Led a team of four fellows from design to deployment.",
    ],
  },
  {
    when: "Sep 2025 – Sep 2026",
    role: "Software developer (national service)",
    org: "Bista Solutions Limited, Accra",
    points: [
      "Built full-stack features for enterprise systems across legacy ASP.NET Web Forms and modern .NET 8 / Next.js applications, from database schema to UI.",
      "Wrote SQL Server and PostgreSQL stored procedures and reporting pipelines, including Excel and PDF exports.",
      "Diagnosed production bugs in validation, calculations and UI state by tracing them to a root cause, and shipped fixes through reviewed pull requests.",
    ],
  },
];

export const sectionButtons = [
  { id: "stacks", label: "Stacks", subtitle: "What I build with" },
  { id: "experiences", label: "Experiences", subtitle: "Where I've worked" },
  { id: "projects", label: "Projects", subtitle: "What I've built" },
];

export const stack = [
  { layer: "Frontend", tools: ["Next.js", "React", "JavaScript", "ASP.NET Web Forms"] },
  { layer: "Backend", tools: ["C#", ".NET 8", "ASP.NET", "EF Core"] },
  { layer: "Database", tools: ["SQL Server", "PostgreSQL"] },
  { layer: "Delivery", tools: ["Git", "GitHub", "Microsoft Azure"] },
];
