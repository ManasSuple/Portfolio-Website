// ============================================================================
// SINGLE SOURCE OF TRUTH — EDIT THIS FILE TO UPDATE YOUR ENTIRE PORTFOLIO
// ============================================================================

export const PORTFOLIO_DATA = {
  meta: {
    brandName: "Manas",
    fullName: "Manas Uday Suple",
    wordmark: "manas.",
    role: "Full-Stack & AI Systems Engineer",
    location: "Mumbai, India",
    status: "Open to hiring",
    email: "manassuple163@gmail.com",
    github: "https://github.com/ManasSuple",
    linkedin: "https://www.linkedin.com/in/manas-suple/",
    dribbble: "https://dribbble.com/manassuple",
    instagram: "https://www.instagram.com/_manas_1994/",
    resumeUrl: "/MANAS-RESUME-UPDATED.pdf",
    heroHeadline: "Always ready to explore, experiment, and create.",
    bio: "I’m Manas Suple, a final-year engineering student in Mumbai with an academic background in both Computer Engineering and Electronics & Telecommunication. I’m naturally curious, learn best through hands-on work, and like breaking down complex problems into simple, organized steps until things work the way they should.",
    closingQuote: "\"Turn complex ideas into reliable systems under the hood and effortless experiences on the surface.\"",
  },

  // 01 — TECH STACK (shadcn/ui Trace Format)
  techTrace: {
    prompt: "inspect --stack --production manas-suple",
    thoughtSummary: "Audited production repositories, AI pipelines, and full-stack builds across 4 core layers.",
    thoughtDetail:
      "Combining a Computer Engineering diploma foundation with modern web and AI tooling—Next.js + Tailwind CSS on the client, Python + FastAPI + LangChain on the backend, and PostgreSQL / Supabase / ChromaDB for structured and vector data.",
    steps: [
      {
        id: "backend",
        command: "scan --layer backend-and-ai",
        duration: "138ms",
        status: "success",
        summary: "Python · FastAPI · LangChain · Google Gemini API · Streamlit · OR-Tools",
        output: [
          "languages:   Python, JavaScript, TypeScript, C++",
          "ai_stack:    LangChain, Google Gemini API, RAG Pipelines, NLP Matching",
          "backend:     FastAPI, RESTful APIs, Google OR-Tools (CP-SAT), Streamlit",
        ],
      },
      {
        id: "frontend",
        command: "scan --layer frontend-and-design",
        duration: "92ms",
        status: "success",
        summary: "Next.js · React · Tailwind CSS · HTML5 · CSS3 · Figma",
        output: [
          "frameworks:  Next.js (App Router), React, Vite",
          "styling:     Tailwind CSS, Responsive UI Systems, Micro-interactions",
          "design:      Figma, UI/UX Prototyping, Wireframing",
        ],
      },
      {
        id: "databases",
        command: "scan --layer databases-and-storage",
        duration: "108ms",
        status: "success",
        summary: "PostgreSQL · Supabase · SQLite · ChromaDB · SQL",
        output: [
          "relational:  PostgreSQL, Supabase (Auth + Storage + DB), SQLite",
          "vector_db:   ChromaDB for semantic embeddings & PDF chunk retrieval",
          "data:        Schema design, relational modeling, query optimization",
        ],
      },
      {
        id: "tooling",
        command: "scan --layer cloud-and-workflow",
        duration: "84ms",
        status: "success",
        summary: "Git & GitHub · Vercel · AWS · Google Colab · VS Code · Kali Linux",
        output: [
          "deploy:      Vercel, Streamlit Cloud, AWS basics",
          "workflow:    Git, GitHub, VS Code, Google Colab, Kali Linux",
        ],
      },
    ],
    finalConclusion:
      "Stack verified: Full-stack web developer and applied AI builder focused on clean UI engineering, Python backends, and real-world automation.",
  },

  // 02 — EXPERIENCE DOSSIER (Horizontal Scrollable File-Folder Carousel)
  // Add new roles here anytime—the horizontal carousel scales automatically.
  experience: [
    {
      id: "FILE-01",
      period: "Jun 2023 — Jul 2023",
      badge: "Internship",
      role: "Public Sector Intern",
      company: "Mira-Bhayandar Municipal Corporation",
      companyLink: "https://mbmc.gov.in/",
      location: "Bhayandar, Maharashtra",
      summary:
        "Studied municipal solid waste management workflows from collection to disposal while managing digital communication and media assets.",
      highlights: [
        "Mapped end-to-end solid waste logistics across municipal zones",
        "Managed official social media & email channels as part of the team",
        "Produced and edited visual content using Canva and Adobe Premiere Pro",
      ],
      stack: ["Operations", "Canva", "Premiere Pro", "Communication"],
    },
  ],

  // 03 — ACADEMIC DOSSIER (Horizontal Scrollable File-Folder Carousel)
  // Add degrees or academic milestones here anytime—the horizontal carousel scales automatically.
  education: [
    {
      id: "EDU-01",
      period: "2024 — Present",
      badge: "B.Tech",
      degree: "Bachelor of Technology (EXTC)",
      institution: "K. J. Somaiya Institute of Technology",
      institutionLink: "https://kjsit.somaiya.edu.in/",
      location: "Mumbai University",
      summary:
        "Pursuing B.Tech in Electronics & Telecommunication Engineering while building full-stack web platforms and applied AI projects.",
      highlights: [
        "Built TimeTable Generator and the KJ Somaiya Industrial Visit Portal",
        "Coursework across DBMS, Cyber Security, and Mobile Communications",
      ],
      stack: ["EXTC", "DBMS", "Full-Stack", "Applied AI"],
    },
    {
      id: "EDU-02",
      period: "2021 — 2024",
      badge: "Diploma",
      degree: "Diploma in Computer Engineering",
      institution: "Shri Bhagubhai Mafatlal Polytechnic",
      institutionLink: "https://sbmp.ac.in/",
      location: "Mumbai, Maharashtra",
      summary:
        "Completed a three-year Computer Engineering diploma building a strong core in programming, databases, and software development.",
      highlights: [
        "Built foundational programming fluency across Python, JS, and SQL",
        "Completed practical software engineering and web development labs",
      ],
      stack: ["Computer Engineering", "Programming", "SQL", "Web Dev"],
    },

  ],

  // 04 — FEATURED PROJECTS
  // Sleeves stay clean & textured on the outside; real screenshots show inside the expanded drawer.
  projects: [
    {
      id: "PRJ-01",
      title: "TimeTable Generator",
      category: "In-Progress · Full-Stack",
      tagline: "Conflict-free academic scheduling engine for departments",
      motif: "blueprint",
      thumbnail: "/images/projects/timetable-generator.jpeg",
      description:
        "An intelligent timetable management system that automates schedule creation across multiple departments and academic years. It generates conflict-free timetables, validates faculty and classroom allocations, supports manual administrative overrides, and centralizes scheduling in one dashboard.",
      stack: ["Next.js", "Tailwind CSS", "FastAPI", "PostgreSQL", "OR-Tools"],
      metrics: [
        { label: "Status", value: "In Development" },
        { label: "Validation", value: "Zero Faculty / Room Clashes" },
        { label: "Control", value: "Automated + Manual Edits" },
      ],
      architecture: [
        { stage: "01. Setup", detail: "Department, subjects, faculty availability, and room capacity inputs" },
        { stage: "02. API", detail: "FastAPI backend with validation & role-based admin controls" },
        { stage: "03. Engine", detail: "Constraint solver eliminating lecture, lab, and faculty overlaps" },
        { stage: "04. Export", detail: "Centralized schedule dashboard with clean printable views" },
      ],
      github: "https://github.com/ManasSuple/TimeTable-Generator",
      live: "",
    },
    {
      id: "PRJ-02",
      title: "KJ-Somaiya IV Portal",
      category: "Featured · Full-Stack",
      tagline: "Role-based industrial visit management platform",
      motif: "mesh",
      thumbnail: "/images/projects/KJ-Somaiya-IV-Portal.jpg",
      description:
        "A full-stack web application that streamlines industrial visit management for K. J. Somaiya College. Students browse, register, and track industrial visits while admins schedule events, manage registrations, and upload media from a secure role-based dashboard.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
      metrics: [
        { label: "Access", value: "Student & Admin RBAC" },
        { label: "Backend", value: "Supabase Realtime + Auth" },
        { label: "Storage", value: "Cloud Image Uploads" },
      ],
      architecture: [
        { stage: "01. Auth", detail: "Supabase Authentication separating student & admin permissions" },
        { stage: "02. Client", detail: "React + TypeScript responsive portal with Tailwind CSS" },
        { stage: "03. Data", detail: "Real-time PostgreSQL tables for visits and registrations" },
        { stage: "04. Media", detail: "Cloud bucket storage for event banners and visit galleries" },
      ],
      github: "https://github.com/ManasSuple/KJ-Somaiya-Project",
      live: "",
    },
    {
      id: "PRJ-03",
      title: "RAG-PDF-Reader",
      category: "Applied AI · RAG",
      tagline: "Real-time conversational Q&A over uploaded PDFs",
      motif: "topo",
      thumbnail: "/images/projects/rag-pdf-reader.jpg",
      description:
        "An interactive web app that lets users chat with any PDF document using Retrieval-Augmented Generation. Upload a PDF and the pipeline parses and chunks the text, creates embeddings via Google Gemini, indexes them in ChromaDB, and answers questions in real time.",
      stack: ["Python", "Streamlit", "LangChain", "Google Gemini", "ChromaDB"],
      metrics: [
        { label: "Pipeline", value: "Chunk → Embed → Retrieve" },
        { label: "Vector DB", value: "ChromaDB Similarity Search" },
        { label: "Deployment", value: "Live on Streamlit Cloud" },
      ],
      architecture: [
        { stage: "01. Parse", detail: "Extracts and splits uploaded PDFs into overlapping text chunks" },
        { stage: "02. Embed", detail: "Generates semantic vectors using Google Gemini embeddings" },
        { stage: "03. Store", detail: "Indexes document vectors inside ChromaDB for fast lookup" },
        { stage: "04. Answer", detail: "LangChain retrieves relevant chunks to ground Gemini responses" },
      ],
      github: "https://github.com/ManasSuple/RAG-PDFReader",
      live: "https://rag-pdfreader-manas-suple.streamlit.app/",
    },
    {
      id: "PRJ-04",
      title: "AI Resume–Job Matcher",
      category: "Applied AI · NLP",
      tagline: "Automated ATS scoring and skill-gap analysis",
      motif: "wave",
      thumbnail: "/images/projects/ai-job-matcher.jpeg",
      description:
        "An AI-powered recruitment assistance platform that automates resume screening by comparing candidate resumes against job descriptions using NLP. Computes match scores, flags missing skills, checks ATS compatibility, and outputs actionable improvement recommendations.",
      stack: ["Python", "NLP", "LLMs", "Streamlit"],
      metrics: [
        { label: "Scoring", value: "Candidate–JD Match %" },
        { label: "Analysis", value: "Skill Gap Detection" },
        { label: "Readiness", value: "ATS Compatibility Audit" },
      ],
      architecture: [
        { stage: "01. Extract", detail: "Parses resume sections and target job description requirements" },
        { stage: "02. Match", detail: "NLP similarity and keyword extraction across core competencies" },
        { stage: "03. Audit", detail: "Identifies missing technical skills and ATS formatting blockers" },
        { stage: "04. Report", detail: "Generates tailored match score and revision checklist" },
      ],
      github: "https://github.com/ManasSuple/AI-Resume-Matcher",
      live: "",
    },
    {
      id: "PRJ-05",
      title: "LinkedIn Post Generator",
      category: "Generative AI · Tool",
      tagline: "Context-aware LinkedIn post studio using Gemini",
      motif: "blueprint",
      thumbnail: "/images/projects/linkedin-post-generator.jpg",
      description:
        "A Streamlit web application powered by Google Gemini and LangChain that transforms any topic into a structured 150–300 word LinkedIn post with calibrated tone, clean readability, and relevant hashtags.",
      stack: ["Python", "Streamlit", "LangChain", "Google Gemini"],
      metrics: [
        { label: "Length", value: "150–300 Word Posts" },
        { label: "Engine", value: "Gemini + LangChain" },
        { label: "Status", value: "Live Web App" },
      ],
      architecture: [
        { stage: "01. Input", detail: "Accepts topic, target tone, and audience parameters" },
        { stage: "02. Prompt", detail: "LangChain structured prompt templates enforcing hook & flow" },
        { stage: "03. Model", detail: "Google Gemini generates formatted post copy + hashtags" },
        { stage: "04. UI", detail: "Clean Streamlit interface for instant review and copy" },
      ],
      github: "https://github.com/ManasSuple/LinkedIn-PostGenerator",
      live: "https://linkedin-postgenerator-manas-suple.streamlit.app/",
    },
    {
      id: "PRJ-06",
      title: "Travel AI Agent",
      category: "Applied AI · Agent",
      tagline: "Automated destination reports & itinerary generator",
      motif: "topo",
      thumbnail: "/images/projects/travel-ai-agent.jpg",
      description:
        "An intelligent travel planning agent built with LangChain and Google Gemini that compiles weather updates, top attractions, budget estimates, simulated flights from Mumbai, and practical travel tips into a single unified report.",
      stack: ["Python", "LangChain", "Google Gemini", "Streamlit"],
      metrics: [
        { label: "Coverage", value: "Weather, Budget & Flights" },
        { label: "Origin", value: "Mumbai Flight Estimates" },
        { label: "Deployment", value: "Live on Streamlit Cloud" },
      ],
      architecture: [
        { stage: "01. Query", detail: "Destination, duration, and preference input" },
        { stage: "02. Tools", detail: "Combines live context fetching with structured itinerary prompts" },
        { stage: "03. Synthesize", detail: "Gemini agent compiles budget, weather, and attractions" },
        { stage: "04. Output", detail: "Unified single-page travel briefing ready to share" },
      ],
      github: "https://github.com/ManasSuple/Travel-Ai-Agent",
      live: "https://travel-ai-agent-manas-suple.streamlit.app/",
    },
  ],

  // 05 — CREDENTIALS & BEYOND CODE (Interactive 3D Stacked Card Deck)
  // Populated with your real certificate images! Add co-curricular photos here anytime.
  beyondCode: [
    {
      id: "01",
      tag: "VIRTUAL EXPERIENCE",
      title: "Deloitte Technology Consulting",
      role: "Forage Simulation",
      caption:
        "Completed Deloitte’s Technology Consulting Virtual Experience Program, focusing on IT transformation and client solution design.",
      image: "/images/articles/Deloitte-Forage.jpg",
      accent: "from-blue-500/20 via-indigo-600/10 to-neutral-900",
    },
    {
      id: "02",
      tag: "VIRTUAL EXPERIENCE",
      title: "Accenture Discovery Program",
      role: "Forage Simulation",
      caption:
        "Completed Accenture’s Discovery Virtual Experience Program covering business analysis, project management, and digital strategy.",
      image: "/images/articles/Accenture-Forage.jpg",
      accent: "from-violet-500/20 via-purple-600/10 to-neutral-900",
    },
    {
      id: "03",
      tag: "GENERATIVE AI · APR 2025",
      title: "GenAI Shaksham",
      role: "Certification",
      caption:
        "Hands-on certification focused on practical Generative AI applications, prompt engineering, and modern LLM workflows.",
      image: "/images/articles/GenAi-Shaksham-Certificate.jpg",
      accent: "from-emerald-500/20 via-teal-600/10 to-neutral-900",
    },
    {
      id: "04",
      tag: "DESIGN · JUL 2025",
      title: "UI/UX Design",
      role: "Certification",
      caption:
        "Trained in user-centered interface design, visual hierarchy, and building clean, accessible web and mobile experiences.",
      image: "/images/articles/UI-UX-Certificate.jpg",
      accent: "from-amber-500/20 via-orange-600/10 to-neutral-900",
    },
    {
      id: "05",
      tag: "GENERATIVE AI · OCT 2024",
      title: "Thoughtful Online Search",
      role: "Generative AI Credential",
      caption:
        "Explored how Generative AI reshapes information retrieval, semantic search, and grounded answer synthesis.",
      image: "/images/articles/Generative-AI-The-Evolution-of-Thoughtful-Online-Search.jpg",
      accent: "from-sky-500/20 via-cyan-600/10 to-neutral-900",
    },
    {
      id: "06",
      tag: "DESIGN TOOLS · APR 2024",
      title: "Figma Training",
      role: "Certification",
      caption:
        "Component libraries, auto-layout systems, and interactive prototyping in Figma for rapid product iteration.",
      image: "/images/articles/Figma-training-Certificate.jpg",
      accent: "from-rose-500/20 via-pink-600/10 to-neutral-900",
    },
  ],
};
