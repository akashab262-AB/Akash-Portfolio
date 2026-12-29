/**
 * Central portfolio content for Akash K — focused on Data Analytics.
 *
 * Asset drop-in locations (all optional — zero broken images when null):
 * - Profile photo: Place image at `public/profile.jpg` and set `personalInfo.profilePhoto = '/profile.jpg'`
 * - Resume PDF:    Place PDF at `public/Akash_K_Resume.pdf` and set `personalInfo.resumeUrl = '/Akash_K_Resume.pdf'`
 * - Certificates:  Place original PDF/PNG/JPG files in `public/certificates/` and set each certificate's `fileUrl`
 *                  (e.g., `fileUrl: '/certificates/google-data-everywhere.pdf'`) and `fileType` ('pdf' | 'image').
 * - Project links: Populate `githubUrl` / `demoUrl` only with real live links.
 */

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'focus', label: 'Focus' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const personalInfo = {
  name: 'Akash K',
  displayName: 'AKASH K',
  initials: 'AK',
  role: 'Aspiring Data Analyst',
  careerInterests: 'Data Analytics | Power BI | SQL | Microsoft Excel | Python',
  headline: 'Transforming Data Into Meaningful Insights.',
  intro:
    "I'm a final-year B.Tech Artificial Intelligence and Data Science student focused on Data Analytics. I enjoy cleaning and analyzing datasets, querying databases with SQL, and building interactive Power BI dashboards and Excel reports to turn raw data into clear, actionable insights.",
  educationShort: 'B.Tech Artificial Intelligence and Data Science',
  college: 'SSM Institute of Engineering and Technology, Dindigul',
  duration: '2023–2027',
  cgpa: '7.74',
  location: 'Dindigul, Tamil Nadu, India',
  email: 'akashab262@gmail.com',
  phone: '+91 9360039433',
  phoneHref: '+919360039433',
  linkedin: 'https://www.linkedin.com/in/akashk2226',
  github: 'https://github.com/akashab262-AB',
  profilePhoto: '/profile.jpg',
  resumeUrl: '/Akash_K_Resume.pdf',
};

export const aboutContent = {
  paragraphs: [
    'I am a final-year B.Tech Artificial Intelligence and Data Science student with a strong focus on Data Analytics and turning raw data into useful insights.',
    'My core interests include cleaning and preparing datasets, working with relational databases using SQL, building pivot tables and reports in Microsoft Excel, and designing interactive dashboards in Power BI.',
    'Through coursework, Grade A certified training at GR Soft Tech, and industry-recognized certifications, I am steadily sharpening my practical analytics skills with Python, Power Query, and DAX.',
    'My goal is to begin my career in a Data Analytics role where I can support better decision-making through accurate reporting and clear data visualization.',
  ],
  highlights: [
    { label: 'Target Role', value: 'Data Analyst' },
    { label: 'Degree', value: 'B.Tech AI & Data Science' },
    { label: 'Batch & CGPA', value: '2023–2027 · 7.74' },
    { label: 'Base', value: 'Dindigul, India' },
  ],
};

export const domains = [
  {
    id: 'preparation',
    number: '01',
    title: 'Data Cleaning & Preparation',
    shortLabel: 'Data Cleaning',
    description:
      'Structuring, cleaning, and transforming raw spreadsheets and tables into accurate, analysis-ready datasets.',
    technologies: [
      'Microsoft Excel',
      'Power Query',
      'SQL',
      'Python',
      'Data Cleaning',
      'Data Transformation',
    ],
    accentClass: 'domain-analytics',
    icon: 'Database',
  },
  {
    id: 'analysis',
    number: '02',
    title: 'Data Analysis & Querying',
    shortLabel: 'Data Analysis',
    description:
      'Exploring patterns, summarizing records, and answering business questions using structured queries and calculated measures.',
    technologies: [
      'SQL Basics',
      'Database Fundamentals',
      'DAX',
      'Python',
      'Data Analysis',
      'Microsoft Excel',
    ],
    accentClass: 'domain-engineering',
    icon: 'SearchCode',
  },
  {
    id: 'visualization',
    number: '03',
    title: 'Dashboards & Reporting',
    shortLabel: 'Visualization',
    description:
      'Presenting key metrics, trends, and findings through interactive Power BI dashboards, KPIs, and clear visual reports.',
    technologies: [
      'Power BI',
      'Data Visualization',
      'KPI Reporting',
      'DAX',
      'Microsoft Excel',
      'Power Query',
    ],
    accentClass: 'domain-ai',
    icon: 'BarChart3',
  },
];

export const skillCategories = [
  {
    id: 'analytics-bi',
    index: '01',
    title: 'BI & Spreadsheet Tools',
    description: 'Core reporting tools used to shape data, build measures, and design interactive dashboards.',
    skills: ['Microsoft Excel', 'Power BI', 'Power Query', 'DAX'],
  },
  {
    id: 'data-analysis',
    index: '02',
    title: 'Data Analytics',
    description: 'End-to-end practices for turning raw records into clear, readable insights.',
    skills: [
      'Data Cleaning',
      'Data Analysis',
      'Data Visualization',
      'Data Transformation',
      'Data Processing',
    ],
  },
  {
    id: 'databases-programming',
    index: '03',
    title: 'Databases & Programming',
    description: 'Querying fundamentals and scripting languages supporting analytics and coursework.',
    skills: ['SQL', 'SQL Basics', 'Database Fundamentals', 'Python', 'Java'],
  },
];

export const projects = [
  {
    id: 'power-bi-dashboard',
    number: '01',
    title: 'Power BI Analytics Dashboard',
    domain: 'Data Analytics · Featured',
    domainKey: 'analytics',
    description:
      'Created an interactive Power BI dashboard for an assigned analytics task, using KPIs, data transformation and visualizations to present meaningful insights.',
    technologies: ['Power BI', 'Power Query', 'DAX', 'Data Analysis'],
    visualType: 'dashboard',
    highlights: [
      'Structured raw data using Power Query transformations prior to modeling.',
      'Defined calculated measures and key performance indicators with DAX.',
      'Organized interactive charts and summaries to make trends easy to scan.',
    ],
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'tourism-management',
    number: '02',
    title: 'Tourism Management System',
    domain: 'Database & Java Application',
    domainKey: 'database',
    description:
      'Developed a Java-based tourism management system applying Abstraction, Inheritance, Polymorphism, Encapsulation and Method Overriding with SQL fundamentals.',
    technologies: ['Java', 'OOP', 'SQL'],
    visualType: 'oop',
    highlights: [
      'Modeled domain entities using Abstraction, Inheritance, and Encapsulation.',
      'Demonstrated runtime Polymorphism and Method Overriding across system components.',
      'Connected application design concepts with structured SQL data fundamentals.',
    ],
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'image-classification',
    number: '03',
    title: 'Image Classification Model',
    domain: 'Academic · Python & ML',
    domainKey: 'academic',
    description:
      'Developed an image classification model to identify and categorize images into predefined classes using machine learning techniques.',
    technologies: ['Python', 'Machine Learning', 'Image Processing'],
    visualType: 'classification',
    highlights: [
      'Prepared image inputs with preprocessing steps suited for model training.',
      'Applied machine learning techniques to classify images across target labels.',
      'Built the workflow in Python with clear separation between preparation and inference.',
    ],
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'rag-ai-application',
    number: '04',
    title: 'RAG-Based Information Retrieval App',
    domain: 'Academic · Python Application',
    domainKey: 'academic',
    description:
      'Built a retrieval-based Python application using ChromaDB and OpenAI API to retrieve relevant information and generate context-aware responses.',
    technologies: ['Python', 'RAG', 'ChromaDB', 'OpenAI API', 'Streamlit'],
    visualType: 'rag',
    highlights: [
      'Implemented a retrieval-augmented workflow connecting vector storage with query responses.',
      'Used ChromaDB to store and retrieve context relevant to user queries.',
      'Wrapped the interaction flow in a clean Streamlit interface.',
    ],
    githubUrl: null,
    demoUrl: null,
  },
];

export const education = [
  {
    id: 'btech',
    period: '2023–2027',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'SSM Institute of Engineering and Technology, Dindigul',
    metricLabel: 'CGPA',
    metricValue: '7.74',
    status: 'Final Year',
  },
  {
    id: 'hsc',
    period: 'Higher Secondary (12th)',
    degree: 'Higher Secondary Certificate',
    institution: 'M.S.P. Solai Nadar Memorial Higher Secondary School, Dindigul',
    metricLabel: 'Percentage',
    metricValue: '78%',
    status: null,
  },
];

export const experience = [
  {
    id: 'gr-soft-tech',
    role: 'Data Analytics & Microsoft Excel Training',
    organization: 'GR Soft Tech, Trichy',
    duration: 'July 2026 – September 2026',
    type: 'Internship & Training',
    trainingAreas: ['Data Analytics (Power BI & SQL)', 'Microsoft Excel'],
    achievements: [
      'Completed Data Analytics training.',
      'Completed Microsoft Excel training.',
      'Achieved Grade A in both certificates.',
    ],
    certificates: [
      {
        id: 'gr-data-analytics',
        title: 'Data Analytics (Power BI & SQL)',
        issuer: 'GR Soft Tech, Trichy',
        credentialId: 'GRC-26010',
        period: 'JUL 2026 – SEPT 2026',
        issuedDate: 'SEPT 2026',
        grade: 'Grade A',
        previewUrl: '/certificates/gr-soft-tech-data-analytics.jpg',
        fileUrl: '/certificates/gr-soft-tech-data-analytics.jpg',
        downloadName: 'Akash_K_GR_Soft_Tech_Data_Analytics.jpg',
      },
      {
        id: 'gr-microsoft-excel',
        title: 'Microsoft Excel',
        issuer: 'GR Soft Tech, Trichy',
        credentialId: 'GRC-26011',
        period: 'JUL 2026 – SEPT 2026',
        issuedDate: 'SEPT 2026',
        grade: 'Grade A',
        previewUrl: '/certificates/gr-soft-tech-microsoft-excel.jpg',
        fileUrl: '/certificates/gr-soft-tech-microsoft-excel.jpg',
        downloadName: 'Akash_K_GR_Soft_Tech_Microsoft_Excel.jpg',
      },
    ],
  },
];

export const certifications = [
  {
    id: 'google-data-everywhere',
    index: '01',
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google / Coursera',
    category: 'Data Analytics',
    date: 'Nov 19, 2025',
    grade: null,
    duration: null,
    credentialId: 'FGBADYCXYPWO',
    verifyUrl: 'https://coursera.org/verify/FGBADYCXYPWO',
    previewUrl: '/certificates/foundations-data-data-everywhere-preview.jpg',
    fileUrl: '/certificates/foundations-data-data-everywhere.pdf',
    fileType: 'pdf',
    downloadName: 'Foundations_Data_Data_Everywhere_Akash_K.pdf',
  },
  {
    id: 'google-hello-python',
    index: '02',
    title: 'Hello, Python!',
    issuer: 'Google / Coursera',
    category: 'Programming',
    date: 'Feb 23, 2026',
    grade: null,
    duration: null,
    credentialId: 'S5BQQ3LF8UWN',
    verifyUrl: 'https://coursera.org/verify/S5BQQ3LF8UWN',
    previewUrl: '/certificates/hello-python-preview.jpg',
    fileUrl: '/certificates/hello-python.jpg',
    fileType: 'image',
    downloadName: 'Hello_Python_Akash_K.jpg',
  },
  {
    id: 'ibm-generative-ai',
    index: '03',
    title: 'Introduction to Generative AI',
    issuer: 'IBM SkillsBuild',
    category: 'Foundations',
    date: '09 Sep 2025',
    grade: null,
    duration: '1 hr 30 mins',
    credentialId: 'MDL-388',
    verifyUrl: null,
    previewUrl: '/certificates/ibm-introduction-to-generative-ai-preview.jpg',
    fileUrl: '/certificates/ibm-introduction-to-generative-ai.pdf',
    fileType: 'pdf',
    downloadName: 'Introduction_to_Generative_AI_Akash_K.pdf',
  },
  {
    id: 'nasscom-stem',
    index: '04',
    title: 'Digital Application Fundamentals (STEM)',
    issuer: 'FutureSkills Prime / Nasscom',
    category: 'Foundations',
    date: '09 Sep 2025',
    grade: null,
    duration: null,
    credentialId: null,
    verifyUrl: null,
    previewUrl: '/certificates/futureskills-digital-application-fundamentals-preview.jpg',
    fileUrl: '/certificates/futureskills-digital-application-fundamentals.pdf',
    fileType: 'pdf',
    downloadName: 'Digital_Application_Fundamentals_STEM_Akash_K.pdf',
  },
  {
    id: 'ibm-html-css-js',
    index: '05',
    title: 'Introduction to HTML, CSS & JavaScript',
    issuer: 'IBM / Coursera',
    category: 'Web Fundamentals',
    date: 'Dec 4, 2025',
    grade: null,
    duration: null,
    credentialId: 'SF90HTUOBUB9',
    verifyUrl: 'https://coursera.org/verify/SF90HTUOBUB9',
    previewUrl: '/certificates/ibm-html-css-javascript-preview.jpg',
    fileUrl: '/certificates/ibm-html-css-javascript.pdf',
    fileType: 'pdf',
    downloadName: 'Introduction_to_HTML_CSS_JS_Akash_K.pdf',
  },
];
