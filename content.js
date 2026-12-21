/*
 * ============================================================
 *  PORTFOLIO CONTENT — edit this one file to personalize the site.
 * ============================================================
 *  - Everything shown on the website comes from here.
 *  - Text marked "[PLACEHOLDER]" or "(guess)" is sample content: replace it.
 *    It shows with a dashed orange outline on the page until you do.
 *  - To hide a whole section, set its "show" value to false.
 *  - Put images in assets/img/ and PDFs in assets/docs/, then point to them
 *    with a path such as "assets/docs/cv.pdf".
 *  - Leave a link as "" to hide its button.
 */
window.PORTFOLIO = {
  site: {
    title: "Edmar Beatingo | Industrial & Systems Engineer, AI & Data",
    description: "Industrial & Systems Engineer, Certified AI Engineer & Data Scientist Associate, Lean Six Sigma Black Belt, Security Risk Management Professional and Registered Safety Manager.",
    accent: "#0f766e"                                // main brand color (any CSS color)
  },

  profile: {
    name: "Edmar Beatingo",
    headline: "Industrial & Systems Engineer · AI Engineer & Data Scientist · Lean Six Sigma Black Belt",
    postNominals: "StudIEAust, SIIEA, CLSSBB",
    tagline: "I apply systems engineering, Lean Six Sigma and AI to fix business processes: from ISO management systems and workflow automation to machine learning and analytics.",
    photo: "assets/img/profile.svg",                 // replace with assets/img/profile.jpg
    location: "Bayawan City, Negros Oriental, Philippines",
    availability: "Open to opportunities",
    workModes: ["Remote", "Hybrid", "On-site"],
    email: "beatingoedmar@gmail.com",
    phone: "",                                       // optional: add your mobile to show a Call button
    links: {
      linkedin: "https://www.linkedin.com/in/edmar-beatingo-studieaust-siiea-clssbb-9a25601aa/",
      github: "https://github.com/edmarbeatingo",
      website: "",
      calendly: ""                                    // booking link for interviews, optional
    },
    cvPdf: "assets/docs/Edmar_Beatingo_CV.pdf",      // replace this file to update your CV
    highlights: [
      { value: "10+", label: "Years in engineering, operations & consulting" },
      { value: "12", label: "Retail stores managed as Branch Manager" },
      { value: "18+", label: "Certifications & credentials" },
      { value: "6", label: "Professional affiliations" }
    ]
  },

  about: {
    show: true,
    paragraphs: [
      "I'm a Business Process and Systems Engineer and an experienced Industrial Engineer. I'm a Microsoft Certified Azure Data Scientist Associate and DataCamp Certified AI Engineer for Data Scientists Associate, and I'm moving into data-centric roles through graduate study in AI and financial engineering.",
      "My background spans manufacturing, warehouse inventory, logistics, retail operations, project leadership and process improvement, strengthened by a Lean Six Sigma Black Belt from International Management Consultancy (Abu Dhabi, UAE). I've managed up to 12 retail stores, led hub operations for last-mile logistics, and audited ISO 9001 quality systems.",
      "I also bring safety and risk expertise as an IBOEHS Registered Safety Manager (USA), DOLE-certified Safety Officer and INSSA Security Risk Management Professional. Today I focus on data-driven strategies that optimize operations, improve decisions and deliver intelligent, scalable solutions."
    ],
    targetRoles: [
      "Business Process / Systems Engineer (guess)",
      "AI Engineer / Data Scientist (guess)",
      "Operational Excellence / Lean Six Sigma Lead (guess)",
      "Quality, Information Security & Risk Management (ISO 9001 / 27001) (guess)"
    ],
    skills: {
      "Process & Quality": ["Lean Six Sigma (DMAIC)", "Value Stream Mapping", "Root Cause Analysis", "Control Charts / SPC", "ISO 9001 QMS", "Internal Auditing"],
      "Systems & Automation": ["Systems Engineering", "Google Apps Script", "Looker Studio", "RPA (Robocorp)", "Workflow Automation", "ISO/IEC 27001 ISMS"],
      "Data & AI": ["Python", "SQL", "Machine Learning", "Azure ML", "Power BI / DAX", "LLMs, LangChain & GraphRAG (Neo4j)"],
      "Project & People": ["PMBOK Project Management", "Workforce Management", "Workforce Analytics", "Team Leadership & Coaching", "Training & Lecturing"],
      "Safety & Risk": ["Safety Management (BOSH, COSH, IH)", "Security Risk Management", "Cybersecurity Fundamentals", "Accident Investigation"]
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
        year: "2026",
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
        year: "2025",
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
        year: "2024",
        image: "",
        summary: "AI Data Analyst internship (Excelerate): explored student engagement data to understand and predict churn.",
        problem: "Which opportunities attract sign-ups, which get completed, and what leads to drop-offs.",
        action: "Explored engagement data and applied data science and ML techniques.",
        result: "Delivered a report, presentation and a recommendation prototype.",
        tags: ["Python", "Churn Analysis", "ML"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Excelerate_Internship_Project-Student_Engagement_Churn_Analysis", demo: "" }
      },
      {
        title: "Marketing campaign performance analysis",
        category: "Data Science & AI",
        year: "2024",
        image: "",
        summary: "Data Analyst internship project for GlobalShala analyzing Facebook ad campaign data.",
        problem: "Marketing needed to cut costs by dropping at least one Facebook ad campaign for the Superhero U event.",
        action: "Analyzed campaign data and built Power BI visualizations for the Finance team.",
        result: "Recommended which campaign to discontinue, presented in a team briefing.",
        tags: ["Python", "Marketing Analytics"],
        links: { details: "", repo: "https://github.com/edmarbeatingo/Excelerate_Internship_Project-Marketing_Campaign_Performance_Analysis", demo: "" }
      },
      {
        title: "Data-driven product management: market analysis",
        category: "Data Science & AI",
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
        title: "GraphRAG knowledge-graph assistant",
        category: "Data Science & AI",
        year: "2025",
        image: "",
        summary: "Associate AI Engineer apprenticeship at Eastridge Analytics (USA).",
        problem: "LLMs answer poorly when facts are spread across connected records.",
        action: "Stored and queried knowledge graphs in Neo4j and combined them with vector search and LangChain pipelines (GraphRAG).",
        result: "[PLACEHOLDER] Accuracy or usability gain you observed.",
        tags: ["LLM", "Neo4j", "LangChain", "GraphRAG"],
        links: { details: "", repo: "", demo: "" }
      },
      {
        title: "AI integration strategy for forensic advisory",
        category: "Data Science & AI",
        year: "2025",
        image: "",
        summary: "Excelerate internship project for Grant Thornton China's forensic advisory practice.",
        problem: "How to bring AI and machine learning into forensic investigations while staying legally compliant.",
        action: "Researched AI fraud-detection methods, designed flowchart algorithms for investigation procedures and wrote a proposal report.",
        result: "Delivered a final pitch of the proposed algorithms to the business.",
        tags: ["AI Strategy", "Fraud Detection", "Compliance"],
        links: { details: "", repo: "", demo: "" }
      },
      {
        title: "ISO 9001 & ISO/IEC 27001 management systems",
        category: "Process & Quality",
        year: "2026",
        image: "",
        summary: "Quality and information security management systems at The Abba Initiative.",
        problem: "The business needed documented, audit-ready quality and security processes.",
        action: "Leading development of the QMS and ISMS: process documentation, risk management, controls, compliance monitoring and automated workflows.",
        result: "[PLACEHOLDER] Audit or certification milestone reached.",
        tags: ["ISO 9001", "ISO/IEC 27001", "Risk Management"],
        links: { details: "", repo: "", demo: "" }
      },
      {
        title: "Global event project plan",
        category: "Project Management",
        year: "2025",
        image: "",
        summary: "Excelerate Project Manager internship with a global team.",
        problem: "Turn a global event idea into a plan a team could execute.",
        action: "Wrote the project charter, Gantt schedule, risk register with mitigations and a full budget.",
        result: "Presented the plan to Excelerate's department leads.",
        tags: ["Project Charter", "Gantt", "Risk Register", "Budget"],
        links: { details: "", repo: "", demo: "" }
      },
      {
        title: "[PLACEHOLDER] Lean Six Sigma Black Belt project",
        category: "Process & Quality",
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
      { role: "Business Process and Systems Engineer", company: "The Abba Initiative", location: "Philippines", start: "Jun 2026", end: "Present", bullets: [
        "Report to the CEO and COO on systems engineering requirements, solution design and process improvement.",
        "Oversee the ISO 9001 Quality Management System and ISO/IEC 27001 Information Security Management System: documentation, risk management, controls, compliance and audit readiness.",
        "Build Google Apps Script automations and Forms, Sheets and Looker Studio dashboards for workflows, monitoring and management reporting."
      ] },
      { role: "Engineering Graduate Scholar (DOST-ERDT), MEng in AI", company: "University of the Philippines Diliman", location: "Philippines", start: "2026", end: "2026", bullets: [
        "Research interest: AI-enabled automation for the Philippine sugarcane industry, including intelligent harvesting systems that address seasonal labor shortages."
      ] },
      { role: "Founder & Consultant", company: "DATAIED Systems", location: "Philippines (remote)", start: "Aug 2025", end: "Aug 2026", bullets: [
        "Consulting in AI, data analytics, process improvement, safety management and Lean Six Sigma project development.",
        "Delivered machine learning, predictive modeling, BI reporting and workflow automation for clients, and mentored Lean Six Sigma practitioners through DMAIC and certification."
      ] },
      { role: "Guest Lecturer, Industrial Engineering", company: "Foundation University", location: "Dumaguete City, Philippines", start: "Aug 2025", end: "May 2026", bullets: [
        "Taught Project Management (PMBOK), Energy Management (ISO 50001, RA 11285), Data Analytics (Power BI, DAX) and Quality Management Systems (TQM, Lean, Six Sigma).",
        "Supported student capstone projects in analytics, quality improvement and operational excellence."
      ] },
      { role: "Internships: Smart Automation & Workflow AI Developer, Forensic AI Strategy Analyst, Project Manager, Prompt Engineering Researcher, AI Engagement Analyst, Data Visualization Analyst", company: "Excelerate", location: "Dubai, UAE (remote)", start: "Aug 2024", end: "Mar 2026", bullets: [
        "Built AI-driven automation workflows with data validation and reporting.",
        "Proposed AI and machine learning integration for Grant Thornton China's forensic advisory services and pitched it to stakeholders.",
        "Wrote a project charter, Gantt schedule, risk register and budget for a global event; analyzed churn and ad-campaign data with Python and Power BI."
      ] },
      { role: "Associate AI Engineer (paid apprenticeship)", company: "Eastridge Analytics LLC", location: "North Carolina, USA (remote)", start: "Apr 2025", end: "May 2025", bullets: [
        "Built GraphRAG pipelines with Neo4j knowledge graphs, vector search and LangChain so LLMs could reason over connected data."
      ] },
      { role: "Store Operations Analyst", company: "Prince Retail Group of Companies", location: "Mandaue City, Cebu", start: "Nov 2024", end: "Feb 2025", bullets: [
        "Reported to the COO on sales, profit, inventory shrinkage and manpower KPIs across all stores, with customer segmentation and compliance monitoring."
      ] },
      { role: "Area Manager, Last Mile", company: "Ninja Van Philippines", location: "Negros Oriental & Siquijor", start: "Aug 2023", end: "Dec 2023", bullets: [
        "Managed hub operations and fleet expansion launches to target timelines, tracked area KPIs and coached fleet officers."
      ] },
      { role: "Courier Franchise Business Owner", company: "Flash Express", location: "Bais City, Negros Oriental", start: "Mar 2023", end: "Jul 2023", bullets: [
        "Ran hub operations, budgets, audits and staffing for a courier franchise."
      ] },
      { role: "Branch Manager · EHS Committee Lead · Assistant Branch Manager", company: "MR DIY Philippines (Bricolage Philippines Inc.)", location: "Negros Island", start: "Aug 2020", end: "Mar 2023", bullets: [
        "Managed up to 12 retail stores as principal adviser to the Division Manager: operations, recruitment, training, cash and inventory control.",
        "Led the Environmental, Safety & Health committee and the OSH program, including inspections and work stoppage orders."
      ] },
      { role: "Environmental Health & Safety Officer · Store Officer", company: "Puregold Price Club, Inc.", location: "Bayawan City", start: "Mar 2019", end: "Aug 2020", bullets: [
        "Ran safety programs, accident investigations and safety training; handled day-to-day store operations, inventory and security."
      ] },
      { role: "Material Planning and Control Officer", company: "Greentree Food Solutions, Inc.", location: "Mandaue City, Cebu", start: "Oct 2018", end: "Dec 2018", bullets: [
        "Coordinated commissary distribution, delivery-vehicle preventive maintenance and GMP compliance."
      ] },
      { role: "Internal Quality Auditor · Warehouse Assistant, Inventory", company: "Universal Robina Sugar Milling Corporation (URC)", location: "Manjuyod, Negros Oriental", start: "Sep 2016", end: "Sep 2018", bullets: [
        "Ran process audits against ISO 9001:2015, reported nonconformities and verified corrective actions.",
        "Managed SAP-based inventory, binning and daily cycle counts, investigating root causes of discrepancies."
      ] },
      { role: "Process Engineer", company: "Sports City International (Mactan Apparels Inc.)", location: "Lapu-Lapu City, Cebu", start: "May 2016", end: "Aug 2016", bullets: [
        "Ran time-and-motion studies and line balancing for sewing lines, and tracked changeovers and shipment schedules."
      ] },
      { role: "Industrial Engineering Intern", company: "Universal Robina Corporation", location: "Manjuyod, Negros Oriental", start: "Apr 2015", end: "Jul 2015", bullets: [
        "Analyzed material flow and bottlenecks in the plant's materials control warehouse."
      ] }
    ]
  },

  education: {
    show: true,
    items: [
      { degree: "Master of Science in Financial Engineering", school: "WorldQuant University", year: "2025 – 2027", note: "in progress" },
      { degree: "Certificate, Data Science & Artificial Intelligence", school: "The University of Tokyo", year: "2026", note: "" },
      { degree: "Master of Engineering in Artificial Intelligence", school: "University of the Philippines Diliman", year: "2026", note: "DOST-ERDT scholar" },
      { degree: "Master of Engineering Practicum in Industrial Engineering", school: "Mapúa University", year: "2022 – 2024", note: "deferred, 9 units completed" },
      { degree: "Bachelor of Science in Industrial Engineering", school: "Foundation University, Dumaguete City", year: "2011 – 2016", note: "" },
      { degree: "Professional Certificate, Data Scientist Pathway", school: "Development Academy of the Philippines", year: "2020 – 2024", note: "Project SPARTA" }
    ]
  },

  credentials: {
    show: true,
    // Certificate files live in the CERTIFICATIONS/ folder of the repo.
    items: [
      { name: "Azure Data Scientist Associate", issuer: "Microsoft", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "AI Engineer for Data Scientists Associate", issuer: "DataCamp", year: "2025", id: "AEDS0018989063209", verifyUrl: "https://www.datacamp.com/certificate/AEDS0018989063209", badge: "CERTIFICATIONS/ai_engineer_for_ds_certification_badge.png" },
      { name: "Python & SQL Data Associate", issuer: "DataCamp", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Neo4j Certified Professional", issuer: "Neo4j", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Certified Automation Developer, Level 1", issuer: "Robocorp", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Lean Six Sigma Black Belt", issuer: "International Management Consultancy, UAE", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Registered Safety Manager", issuer: "International Board of Environmental Health & Safety (IBOEHS), USA", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Certified Safety Officer (BOSH, COSH, IH)", issuer: "DOLE Philippines", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Security Risk Management Professional – Country (SRMP-C)", issuer: "INSSA", year: "2026", id: "", verifyUrl: "CERTIFICATIONS/inssa_certified_security_risk_management_professional_srmp_country.pdf", badge: "" },
      { name: "Certified in Cybersecurity (CC), course completion", issuer: "ISC2", year: "2026", id: "", verifyUrl: "CERTIFICATIONS/isc2_certified_in_cybersecurity_course_completion.pdf", badge: "" },
      { name: "Generative AI Overview for Project Managers", issuer: "Project Management Institute", year: "2026", id: "", verifyUrl: "", badge: "" },
      { name: "Certified Peer Reviewer Course", issuer: "Elsevier Researcher Academy", year: "2026", id: "", verifyUrl: "CERTIFICATIONS/elsevier_certified_peer_reviewer_excellence.pdf", badge: "" },
      { name: "Microsoft Power BI Data Analyst Professional Certificate", issuer: "Coursera", year: "2025", id: "", verifyUrl: "", badge: "" },
      { name: "Artificial Intelligence in Lean Six Sigma, White Belt", issuer: "", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "ClickUp Expert Certification", issuer: "ClickUp", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Certified Safety Inspector", issuer: "", year: "", id: "", verifyUrl: "", badge: "" },
      { name: "Project Management Professional Training", issuer: "International Management Consultancy", year: "2022", id: "", verifyUrl: "", badge: "" },
      { name: "International Diploma in Occupational Safety, Health & Environment", issuer: "RODECH Training Services Link International", year: "2020", id: "", verifyUrl: "", badge: "" }
    ]
  },

  pitch: {
    show: true,
    pdf: "",                       // optional: "assets/docs/pitch-deck.pdf" adds a download button
    slides: [
      { title: "The value I bring", points: ["An engineer who speaks operations, quality and data: I find the waste, then build the system, automation or model that removes it.", "Cost, time, quality, safety and risk improvements backed by data."] },
      { title: "Track record", points: ["10+ years across manufacturing, warehousing, logistics, retail and consulting", "Managed up to 12 retail stores; led last-mile hub operations and expansion", "Now running ISO 9001 and ISO/IEC 27001 systems and business automation, reporting to the CEO and COO"] },
      { title: "Credentials", points: ["Azure Data Scientist Associate · DataCamp AI Engineer · Neo4j Certified Professional", "Lean Six Sigma Black Belt · Registered Safety Manager · INSSA SRMP-C", "Graduate study: MEng in AI (UP Diliman) · MSc Financial Engineering (WorldQuant)"] },
      { title: "How I work", points: ["Define → Measure → Analyze → Improve → Control", "Clear plans, visible progress, no surprises", "People first: change sticks when teams own it"] },
      { title: "My first 90 days", points: ["30: Learn the process and the people, find quick wins", "60: Launch 1–2 improvement or automation projects with clear KPIs", "90: Show measured results and a roadmap"] },
      { title: "Let's talk", points: ["beatingoedmar@gmail.com", "linkedin.com/in/edmar-beatingo-studieaust-siiea-clssbb-9a25601aa"] }
    ]
  },

  affiliations: {
    show: true,
    items: [
      { name: "International Council on Systems Engineering (INCOSE)", role: "Individual Member", since: "2026", url: "https://www.incose.org", logo: "" },
      { name: "Analytics & Artificial Intelligence Association of the Philippines (AAP)", role: "Individual Member", since: "2026", url: "", logo: "" },
      { name: "Philippine Society for Quality (PSQ)", role: "Individual Member", since: "2026", url: "", logo: "" },
      { name: "Philippine Institute of Industrial Engineers (PIIE)", role: "Individual Member", since: "2025", url: "", logo: "" },
      { name: "Industrial Engineers Australia (IEA)", role: "Student Member, Overseas Division · post-nominal SIIEA", since: "", url: "", logo: "" },
      { name: "Engineers Australia", role: "Student Member · post-nominal StudIEAust", since: "", url: "https://www.engineersaustralia.org.au", logo: "" }
    ]
  },

  testimonials: {
    show: false,                   // set to true once you have quotes you can publish
    items: [
      { quote: "[PLACEHOLDER] A short quote from a manager or client about the impact of your work.", name: "Name", title: "Title, Company" }
    ]
  }
};
