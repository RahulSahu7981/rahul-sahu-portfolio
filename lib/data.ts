export const profile = {
  name: "Rahul Sahu",
  title: "Data Analyst · Data Engineer",
  subtitle: "Microsoft Fabric & Azure",
  tagline:
    "I architect Lakehouse pipelines, AI-driven analytics, and enterprise BI products that ship measurable cost and decision-making impact.",
  location: "Noida, India",
  email: "rahulsahuengineer2002@gmail.com",
  phone: "+91-8882953136",
  image: "/Rahul_Sahu_Profile_Image.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/rahul-sahu-b26323171/",
    github: "https://github.com/RahulSahu7981",
    leetcode: "https://leetcode.com/rs7981/",
    resume: "/Rahul_Sahu_DA_DE.pdf",
  },
  status: "Open to Data Analyst / Data Engineer roles",
  summary:
    "Data Analyst & Data Engineer with 1.5+ years of experience designing ETL/ELT pipelines, Lakehouse architectures, and enterprise BI & analytics solutions on Microsoft Fabric, Azure Synapse, Databricks, and PySpark. Strong in SQL, Python, PySpark, DAX, and Power BI, with applied expertise in statistical modeling, hypothesis testing, and AI-driven analytics. Recognized for early promotion to Software Engineer 1 and consistent delivery of measurable cost, performance, and decision-making impact for global enterprise clients.",
};

export const stats = [
  { label: "Years of Experience", value: "1.5+", accent: "from-violet-500 to-fuchsia-500" },
  { label: "Microsoft Certifications", value: "3", accent: "from-cyan-500 to-blue-500" },
  { label: "Power BI Dashboards", value: "14+", accent: "from-emerald-500 to-teal-500" },
  { label: "Annual Cloud Cost Saved", value: "$8K", accent: "from-amber-500 to-orange-500" },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "MAQ Software",
    role: "Software Engineer 1 — Data Engineering & Analytics",
    period: "Jun 2025 — Present",
    location: "Noida, India",
    bullets: [
      "Architected a production-grade **Medallion (Bronze–Silver–Gold)** Lakehouse on **Microsoft Fabric** using **PySpark** and Delta Lake with incremental loads and schema-evolution handling, reducing analytics query latency by **35%** and pipeline failures by **60%** across multi-million-row datasets.",
      "Optimized **30+ T-SQL queries** on **Azure Synapse** via partitioning, indexing, and CTE refactoring, cutting data scan size by **50%**, reducing retrieval time by **40%**, and delivering **$8K in annual cloud cost savings** for the client.",
      "Engineered an **AI-powered data intelligence platform** with a natural-language query builder (**SynapseML + Azure OpenAI**) and dual-output extraction (Delta tables + automated CSV email exports), boosting **self-service data accessibility by 60%** for non-technical business users.",
      "Migrated **30+ Power BI reports** from legacy sources to optimized Synapse semantic models with refreshed DAX measures and aggregations, reducing scan size by **47%** and improving dashboard refresh speed and capacity utilization.",
      "Configured end-to-end **ETL job monitoring, logging, and alerting** via Azure Monitor and Fabric activity logs; collaborated with QA and stakeholders to triage incidents, enabling early failure detection and faster data-quality resolution.",
    ],
    tech: ["Microsoft Fabric", "PySpark", "Delta Lake", "Azure Synapse", "Azure OpenAI", "SynapseML", "Power BI", "T-SQL"],
  },
  {
    company: "MAQ Software",
    role: "Associate Software Engineer — BI & Analytics",
    period: "Dec 2024 — Jun 2025",
    location: "Noida, India",
    bullets: [
      "Designed **14+ executive-level Power BI dashboards** for global enterprise clients in collaboration with **cross-functional stakeholders** (product, sales, leadership), integrating **5+ source platforms** and generating **25K+ views** while improving refresh performance by **23%**.",
      "Developed a **propensity analysis platform** applying **statistical hypothesis testing** (T-tests, P-values) with cohort and longitudinal before/after methodologies, enabling stakeholders to self-serve causal insights and measure program lift independently.",
      "Reduced data inconsistencies by **27%** via standardized SQL/Power Query cleaning, deduplication, and merge/append logic; automated access-provisioning workflows with **Power Apps + Power Automate**, cutting manual operational effort by **70%**.",
      "Delivered **Monthly Business Review (MBR)** analytics on learner adoption, engagement, and program ROI, presenting findings to leadership and directly informing **data-driven strategic planning** for the following quarter.",
    ],
    tech: ["Power BI", "DAX", "Power Query (M)", "SQL", "Power Apps", "Power Automate", "Statsmodels"],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  impact: string[];
  tech: string[];
  accent: string;
};

export const projects: Project[] = [
  {
    title: "AI Support Agent",
    subtitle: "Multi-Agent GenAI Pipeline · Microsoft Fabric + Azure OpenAI",
    period: "Jan — Apr 2026",
    description:
      "End-to-end AI pipeline ingesting live tickets from a Fabric Warehouse, auto-categorizing requests via LLMs and routing to specialized sub-agents with parallel processing. Automates Outlook thread extraction and warehouse-backed access validation for context-aware drafting — eliminating SME dependency.",
    impact: [
      "Time-to-draft cut from 1–2 hours to under 30 minutes per ticket",
      "3 specialized sub-agents (Access, Data Issue, Domain)",
      "~40% reduction in L1 triage workload",
      "Eliminated SME dependency for context gathering",
    ],
    tech: ["Python", "Microsoft Fabric", "Azure OpenAI", "Multi-Agent Architecture", "Outlook API"],
    accent: "from-violet-500 via-fuchsia-500 to-pink-500",
  },
  {
    title: "WorkFast — AI DevOps Agent",
    subtitle: "Multi-Agent Orchestration · GitHub Copilot + Azure DevOps + Fabric",
    period: "Oct — Dec 2025",
    description:
      "Multi-agent orchestration system on GitHub Copilot automating ADO task creation, sprint hygiene, and Fabric deployments across DEV/UAT/PROD environments. Single-prompt audit-ready releases via REST APIs and Fabric Git integration.",
    impact: [
      "70% reduction in daily DevOps overhead",
      "6 integrated sub-agents (ADO, Fabric, Databricks, Copilot Studio, Wiki, Chief-of-Staff)",
      "80% reduction in release errors",
      "Single-prompt audit-ready releases",
    ],
    tech: ["GitHub Copilot", "Azure DevOps REST APIs", "Microsoft Fabric", "M365", "Fabric Git", "Databricks"],
    accent: "from-cyan-500 via-blue-500 to-indigo-500",
  },
];

export type SkillGroup = {
  category: string;
  icon: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    icon: "Code2",
    items: ["Python", "SQL", "T-SQL", "PySpark", "Spark SQL", "DAX", "R"],
  },
  {
    category: "Data Engineering",
    icon: "Database",
    items: [
      "ETL / ELT",
      "Data Lakehouse",
      "Delta Lake",
      "Medallion Architecture",
      "Data Warehousing",
      "Star / Snowflake Modeling",
      "Incremental Loads",
      "Apache Spark",
    ],
  },
  {
    category: "Cloud & Platforms",
    icon: "Cloud",
    items: [
      "Microsoft Fabric",
      "Azure Synapse",
      "Azure Data Factory",
      "ADLS Gen2",
      "Azure OpenAI",
      "Databricks",
    ],
  },
  {
    category: "BI & Analytics",
    icon: "BarChart3",
    items: [
      "Power BI",
      "DAX",
      "Tabular Editor",
      "Power Query (M)",
      "Hypothesis Testing",
      "A/B Testing",
      "Cohort Analysis",
      "KPI Reporting",
      "Pandas",
      "NumPy",
      "Statsmodels",
    ],
  },
  {
    category: "Databases & Tools",
    icon: "GitBranch",
    items: [
      "SQL Server",
      "PostgreSQL",
      "MongoDB",
      "Git",
      "Azure DevOps",
      "CI/CD",
      "Power Apps",
      "Power Automate",
      "Excel (Advanced)",
    ],
  },
];

export type Certification = {
  name: string;
  code: string;
  issuer: string;
  url: string;
};

export const certifications: Certification[] = [
  {
    name: "Fabric Data Engineer Associate",
    code: "DP-700",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/RAHULSAHU-2302/6C089D0101407D83?sharingId=B8585386ACDDD080",
  },
  {
    name: "Fabric Analytics Engineer Associate",
    code: "DP-600",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/RAHULSAHU-2302/C0523FCF09FAF80C?sharingId=B8585386ACDDD080",
  },
  {
    name: "M365 Copilot & Agent Administration Fundamentals",
    code: "AB-900",
    issuer: "Microsoft",
    url: "https://learn.microsoft.com/api/credentials/share/en-us/RAHULSAHU-2302/4589AF8FEC0F26D5?sharingId=B8585386ACDDD080",
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Data Science",
  institution: "Netaji Subhas University of Technology",
  period: "Aug 2021 — May 2025",
  location: "New Delhi, India",
  highlight: "CGPA: 8.0 / 10",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Big Data Analytics",
    "Machine Learning",
    "Statistics & Probability",
    "Data Mining",
    "Operating Systems",
    "Cloud Computing",
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
