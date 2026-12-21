/*
 * ============================================================
 *  PORTFOLIO CONTENT — edit this one file to personalize the site.
 * ============================================================
 *  - Everything shown on the website comes from here.
 *  - Text marked "[PLACEHOLDER]" or "(guess)" is sample content: replace it.
 *  - To hide a whole section, set its "show" value to false.
 *  - Put images in assets/img/ and PDFs in assets/docs/, then point to them
 *    with a path such as "assets/docs/cv.pdf".
 *  - Leave a link as "" to hide its button.
 */
window.PORTFOLIO = {
  site: {
    title: "Edmar Beatingo | Industrial Engineer, AI & Data Portfolio",
    description: "Industrial Engineer, Lean Six Sigma Black Belt and data science / AI practitioner. Projects, CV, credentials and pitch deck.",
    accent: "#0f766e"                                // main brand color (any CSS color)
  },

  profile: {
    name: "Edmar Beatingo",
    headline: "Industrial Engineer · Azure Data Scientist · Lean Six Sigma Black Belt",
    tagline: "Industrial Engineer moving into data-driven roles, combining process improvement, safety and security risk management with AI and data science.",
    photo: "assets/img/profile.svg",                 // replace with assets/img/profile.jpg
    location: "Philippines",                        // from GitHub; add your city,
    availability: "Open to opportunities",           // e.g. "Open to full-time roles", "Not looking"
    workModes: ["On-site", "Hybrid", "Remote"],
    email: "beatingoedmar@gmail.com",
    phone: "",                                       // optional, e.g. "+63 900 000 0000"
    links: {
      linkedin: "https://www.linkedin.com/in/edmar-beatingo-studieaust-siiea-clssbb-9a25601aa/",
      github: "https://github.com/edmarbeatingo",
      website: "",
      calendly: ""                                    // booking link for interviews, optional
    },
    cvPdf: "",                                       // upload assets/docs/cv.pdf, then set "assets/docs/cv.pdf"
    // Quick facts recruiters scan first
    highlights: [
      { value: "X+", label: "Years of experience" },          // [PLACEHOLDER] add your number
      { value: "8", label: "Certifications & credentials" },
      { value: "Black Belt", label: "Lean Six Sigma" },
      { value: "51", label: "Public GitHub repositories" }     // update as it grows
    ]
  },

  about: {
    show: true,
    paragraphs: [
      "I'm an experienced Industrial Engineer, Microsoft Certified Azure Data Scientist Associate and DataCamp Certified AI Engineer for Data Scientists Associate, moving into data-driven roles through continuous upskilling in AI, data science and analytics.",
      "My background spans warehouse inventory management, retail operations, project leadership and process improvement, strengthened by Lean Six Sigma methods and a Black Belt from International Management Consultancy (Abu Dhabi, UAE).",
      "Beyond technology, I bring Safety Management expertise as a Registered Safety Manager accredited by the International Board of Environmental Health & Safety (Arizona, USA), and security risk and cybersecurity credentials from INSSA and ISC2."
    ],
    targetRoles: [
      "Data Scientist / Data Analyst (guess)",
      "AI Engineer / ML Engineer (guess)",
      "Process Excellence / Continuous Improvement Lead (guess)",
      "Operations, Safety & Risk Management (guess)"
    ],
    skills: {
      "Process & Quality": ["Lean Six Sigma (DMAIC)", "Value Stream Mapping", "Root Cause Analysis", "SPC", "5S / Kaizen", "Standard Work"],
      "Project Management": ["Agile / Scrum", "Waterfall", "Risk Management", "Stakeholder Management", "MS Project / Jira"],
      "Data & AI": ["Python", "Jupyter / pandas", "Machine Learning", "Microsoft Azure ML", "SQL", "Power BI / Excel"],
      "Automation & Integration": ["Google Apps Script", "RPA (Robocorp)", "Workflow Automation", "API Integration"],
      "Safety, Risk & Security": ["Occupational Safety & Health", "Security Risk Management", "Cybersecurity Fundamentals", "Inventory & Warehouse Ops"]
    }
  },

  projects: {
    show: true,
    // Each project: write it as Problem → Action → Result. Numbers win interviews.
    items: [
      {
        title: "Project SPARTA: Predicting earthquake recurrence",
        category: "Data Science & AI",
        year: "2024",
        image: "",
        summary: "Data Scientist capstone, published as a preprint: machine learning on PHIVOLCS earthquake records to find high-risk areas in the Philippines.",
        problem: "Find patterns and high-risk areas in Philippine earthquake data to support disaster preparedness.",
        action: "Analyzed PHIVOLCS records (2016 onward) in Python and trained a Random Forest to flag quakes of magnitude 5.5 or higher.",
        result: "ROC AUC of about 0.71; historical frequency and time since the last quake were the strongest predictors.",
        tags: ["Python", "Random Forest", "Geospatial", "Jupyter"],
        links: { details: "https://doi.org/10.13140/RG.2.2.24530.88006", repo: "https://github.com/edmarbeatingo/Project_SPARTA-Data_Scientist_Capstone_Project", demo: "" }
      },
      {
        title: "Sales order automation with Google Apps Script",
        category: "Automation & Integration",
        year: "",
        image: "",
        summary: "Smart automation workflow (Excelerate internship) that automates sales order entry, validation and reporting.",
        problem: "[PLACEHOLDER] Manual order entry was slow and error-prone.",
        action: "Built a Google Apps Script system for data entry, validation and automatic reports.",
        result: "[PLACEHOLDER] Time saved / errors removed.",
        tags: ["Google Apps Script", "JavaScript", "Workflow Automation"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Smart_Automation_Workflow_Excelerate_Internship_Project", demo: "" }
      },
      {
        title: "RPA bot for sales data handling",
        category: "Automation & Integration",
        year: "",
        image: "",
        summary: "Python robot built with Robocorp that automates sales data handling on the RobotSpareBin Industries site.",
        problem: "Repetitive web data entry tasks.",
        action: "Built a Python RPA bot with Robocorp to fill forms, collect results and produce reports.",
        result: "[PLACEHOLDER] What the bot achieves end to end.",
        tags: ["Python", "RPA", "Robocorp"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Project_Automation_RPA_with_Robocorp", demo: "" }
      },
      {
        title: "Student engagement churn analysis",
        category: "Data Science & AI",
        year: "",
        image: "",
        summary: "AI Data Analyst internship (Excelerate): explored student engagement data to understand and predict churn.",
        problem: "[PLACEHOLDER] Which students drop off, and why.",
        action: "Explored engagement data and applied data science and ML techniques.",
        result: "[PLACEHOLDER] Key drivers of churn / recommendations.",
        tags: ["Python", "Churn Analysis", "ML"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Excelerate_Internship_Project-Student_Engagement_Churn_Analysis", demo: "" }
      },
      {
        title: "Marketing campaign performance analysis",
        category: "Data Analytics",
        year: "",
        image: "",
        summary: "Data Analyst internship project for GlobalShala analyzing Facebook ad campaign data.",
        problem: "[PLACEHOLDER] Which campaigns gave the best return.",
        action: "Analyzed Facebook ad campaign data to compare performance across campaigns.",
        result: "[PLACEHOLDER] Top insight, e.g. cost per result cut by X%.",
        tags: ["Python", "Marketing Analytics"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Excelerate_Internship_Project-Marketing_Campaign_Performance_Analysis", demo: "" }
      },
      {
        title: "Data-driven product management: market analysis",
        category: "Data Analytics",
        year: "",
        image: "",
        summary: "DataCamp project applying data analysis to product management and market decisions.",
        problem: "[PLACEHOLDER] The product or market question answered.",
        action: "Analyzed market data in Python to inform product decisions.",
        result: "[PLACEHOLDER] Key recommendation.",
        tags: ["Python", "Product Analytics"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Datacamp_Project-Data_Driven_Product_Management-Market_Analysis", demo: "" }
      },
      {
        title: "[PLACEHOLDER] Lean Six Sigma Black Belt project",
        category: "Lean Six Sigma",
        year: "",
        image: "",
        summary: "Add your Black Belt DMAIC project here: recruiters for CI roles look for this first.",
        problem: "Baseline problem and metric (e.g. defect rate X%).",
        action: "DMAIC tools used: VSM, root cause analysis, DOE, control plan.",
        result: "Measured result and savings.",
        tags: ["DMAIC", "Minitab"],
        links: { details: "", repo: "", demo: "" }
      }
    ]
  },

  experience: {
    show: true,
    items: [
      {
        role: "[PLACEHOLDER] Your role",
        company: "DATAIED Systems",
        location: "City, Country",
        start: "2022",
        end: "Present",
        bullets: [
          "[PLACEHOLDER] What you do and one measurable result."
        ]
      },
      {
        role: "[PLACEHOLDER] Industrial Engineer (warehouse / retail operations)",
        company: "[PLACEHOLDER] Company Name",
        location: "City, Country",
        start: "2019",
        end: "2022",
        bullets: [
          "[PLACEHOLDER] Warehouse inventory management: accuracy or cost result.",
          "[PLACEHOLDER] Process improvement or project leadership result."
        ]
      }
    ]
  },

  education: {
    show: true,
    items: [
      { degree: "[PLACEHOLDER] BS Industrial Engineering", school: "Foundation University, Dumaguete (guess: listed as your affiliation on your 2024 paper)", year: "", note: "" }
    ]
  },

  credentials: {
    show: true,
    // Certificate files live in the CERTIFICATIONS/ folder of the repo.
    items: [
      { name: "Azure Data Scientist Associate", issuer: "Microsoft", year: "", id: "", verifyUrl: "", badge: "" },  // add Microsoft Learn verify link
      { name: "AI Engineer for Data Scientists Associate", issuer: "DataCamp", year: "2025", id: "AEDS0018989063209", verifyUrl: "https://www.datacamp.com/certificate/AEDS0018989063209", badge: "CERTIFICATIONS/ai_engineer_for_ds_certification_badge.png" },
      { name: "Lean Six Sigma Black Belt", issuer: "International Management Consultancy, UAE", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Registered Safety Manager", issuer: "International Board of Environmental Health & Safety (USA)", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Occupational Safety & Health", issuer: "Philippines", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Security Risk Management Professional – Country (SRMP-C)", issuer: "INSSA", year: "2026", id: "", verifyUrl: "CERTIFICATIONS/inssa_certified_security_risk_management_professional_srmp_country.pdf", badge: "" },
      { name: "CC Certified in Cybersecurity (course)", issuer: "ISC2", year: "2026", id: "", verifyUrl: "CERTIFICATIONS/isc2_certified_in_cybersecurity_course_completion.pdf", badge: "" },
      { name: "Certified Peer Reviewer Course", issuer: "Elsevier Researcher Academy", year: "2026", id: "", verifyUrl: "CERTIFICATIONS/elsevier_certified_peer_reviewer_excellence.pdf", badge: "" },
      { name: "[PLACEHOLDER] SIIEA credential (from your LinkedIn URL)", issuer: "Issuing body", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "[PLACEHOLDER] Study Australia credential (from your LinkedIn URL)", issuer: "Issuing body", year: "", id: "", verifyUrl: "", badge: "" }
    ]
  },

  pitch: {
    show: true,
    pdf: "",                       // optional: "assets/docs/pitch-deck.pdf" adds a download button
    // Short "why hire me" deck, shown as slides on the site.
    slides: [
      { title: "The value I bring", points: ["An engineer who speaks both operations and data: I find the waste, then build the model or automation that removes it.", "Cost, time, quality and safety improvements backed by data."] },
      { title: "Track record", points: ["Industrial Engineer: warehouse, retail operations, project leadership", "Microsoft Azure Data Scientist · DataCamp AI Engineer · Lean Six Sigma Black Belt", "[PLACEHOLDER] One measurable result, e.g. $X saved or X% faster"] },
      { title: "How I work", points: ["Define → Measure → Analyze → Improve → Control", "Clear plans, visible progress, no surprises", "People first: change sticks when teams own it"] },
      { title: "My first 90 days", points: ["30: Learn the process and the people, find quick wins", "60: Launch 1–2 improvement projects with clear KPIs", "90: Show measured results and a roadmap"] },
      { title: "Let's talk", points: ["[PLACEHOLDER] The role you want and why this company", "Email · LinkedIn · Book a call (see Contact)"] }
    ]
  },

  affiliations: {
    show: true,
    items: [
      { name: "[PLACEHOLDER] Professional engineering society", role: "Member", since: "2019", url: "", logo: "" },
      { name: "[PLACEHOLDER] Project Management Institute (PMI) chapter", role: "Member", since: "2023", url: "", logo: "" },
      { name: "[PLACEHOLDER] Quality / Six Sigma association", role: "Member", since: "2024", url: "", logo: "" }
    ]
  },

  testimonials: {
    show: true,
    items: [
      { quote: "[PLACEHOLDER] A short quote from a manager or client about the impact of your work.", name: "Name", title: "Title, Company" }
    ]
  }
};
