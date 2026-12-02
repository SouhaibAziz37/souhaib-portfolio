export interface SkillItem {
  name: string;
  icon: string;
  badge?: string;
}

export interface SkillCategory {
  key:
    | "aiMl"
    | "computerVision"
    | "frontend"
    | "backend"
    | "databaseTools"
    | "cloudLearning";
  title: string;
  description: string;
  items: SkillItem[];
}

export interface FeaturedProject {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  status: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: {
    layer: string;
    stack: string;
    role: string;
  }[];
  highlights: string[];
  technologies: string[];
  github: string | null;
  liveDemo: string | null;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  status: "Completed" | "Ongoing" | "In Development";
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  technologies: string[];
  github: string | null;
  liveDemo: string | null;
}

export const portfolio = {
  personal: {
    name: "Souhaib Aziz",
    role: "AI & Web Developer",
    tagline:
      "Building practical AI systems, computer vision pipelines, and modern full-stack web applications with Python, Next.js, TypeScript, and FastAPI.",
    heroFocus: [
      "Artificial Intelligence & ML",
      "Computer Vision (OpenCV / MediaPipe)",
      "Full-Stack Web (Next.js / FastAPI)",
    ],
    location: "Pakistan",
    email: "Souhaibazizofficial@gmail.com",
    education: {
      degree: "BS Computer Science",
      specialization: "Artificial Intelligence Specialization",
      institution: "Barani Institute of Information Technology",
    },
  },

  social: {
    github: "https://github.com/SouhaibAziz37",
    linkedin: "https://www.linkedin.com/in/souhaib-aziz-9363353a7/",
  },

  skillCategories: [
    {
      key: "aiMl",
      title: "AI & Machine Learning",
      description:
        "Designing supervised models, deep learning experiments, and LLM-driven applications.",
      items: [
        { name: "Python", icon: "python" },
        { name: "Machine Learning", icon: "brain" },
        { name: "Deep Learning", icon: "layers" },
        { name: "Generative AI", icon: "sparkles" },
        { name: "Scikit-learn", icon: "scikitlearn" },
        { name: "TensorFlow", icon: "tensorflow" },
        { name: "Pandas", icon: "pandas" },
        { name: "NumPy", icon: "numpy" },
      ],
    },
    {
      key: "computerVision",
      title: "Computer Vision",
      description:
        "Real-time hand tracking, pose landmark extraction, and frame-level video analysis.",
      items: [
        { name: "OpenCV", icon: "opencv" },
        { name: "MediaPipe", icon: "eye" },
      ],
    },
    {
      key: "frontend",
      title: "Frontend Development",
      description:
        "Crafting responsive, accessible user interfaces with modern React and TypeScript.",
      items: [
        { name: "React.js", icon: "react" },
        { name: "Next.js", icon: "nextjs" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "JavaScript", icon: "javascript" },
      ],
    },
    {
      key: "backend",
      title: "Backend Development",
      description:
        "Structuring fast, reliable APIs that connect ML pipelines with web clients.",
      items: [
        { name: "FastAPI", icon: "fastapi" },
        { name: "Python", icon: "python" },
        { name: "Flask", icon: "flask" },
        { name: "REST APIs", icon: "webhook" },
      ],
    },
    {
      key: "databaseTools",
      title: "Database & Tools",
      description:
        "Relational data modeling, ORM workflows, and disciplined version control.",
      items: [
        { name: "SQL Server", icon: "database" },
        { name: "SQL", icon: "sql" },
        { name: "SQLAlchemy", icon: "sqlalchemy" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
      ],
    },
    {
      key: "cloudLearning",
      title: "Cloud & Learning",
      description:
        "Expanding cloud infrastructure fundamentals alongside core AI and web engineering.",
      items: [
        {
          name: "Microsoft Azure",
          icon: "cloud",
          badge: "Learning",
        },
      ],
    },
  ] as SkillCategory[],

  featuredProject: {
    id: "batting-craft",
    name: "Batting Craft",
    subtitle: "AI-Powered Cricket Batting Analysis Application",
    badge: "Final Year Project · Featured Case Study",
    status: "In Development (FYP)",
    summary:
      "An AI-powered cricket batting analysis platform that combines computer vision and full-stack web engineering to analyze batting videos and deliver structured technical feedback.",
    problem:
      "Developing cricketers rarely have access to affordable, objective biomechanical feedback on batting stance, posture, and shot mechanics without specialized coaching setups.",
    solution:
      "Batting Craft pairs a Next.js and TypeScript web interface with a Python FastAPI backend that extracts body landmarks via MediaPipe, runs machine learning analysis on batting clips, and stores evaluation records in SQL Server.",
    architecture: [
      {
        layer: "Frontend UI",
        stack: "Next.js, React, TypeScript, Tailwind CSS",
        role: "Video upload workflow, session views, and structured technical feedback presentation.",
      },
      {
        layer: "Backend API",
        stack: "Python, FastAPI",
        role: "REST endpoints orchestrating video ingestion, inference jobs, and result delivery.",
      },
      {
        layer: "Vision & ML",
        stack: "MediaPipe, Machine Learning",
        role: "Pose landmark detection and ML evaluation of cricket batting mechanics.",
      },
      {
        layer: "Persistence",
        stack: "SQL Server",
        role: "Relational storage for player profiles, video sessions, and analysis records.",
      },
    ],
    highlights: [
      "Processes cricket batting videos through a MediaPipe pose-landmark pipeline",
      "Applies machine learning analysis to generate actionable technical feedback",
      "Connects a responsive Next.js TypeScript frontend to a Python FastAPI backend",
      "Persists analysis results and session history in SQL Server",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "MediaPipe",
      "Machine Learning",
      "SQL Server",
    ],
    github: null,
    liveDemo: null,
  } as FeaturedProject,

  projects: [
    {
      id: "ai-virtual-mouse",
      name: "AI Virtual Mouse",
      category: "Computer Vision",
      status: "Completed",
      summary:
        "Hands-free desktop cursor control powered by real-time webcam hand-landmark detection and gesture classification.",
      problem:
        "Standard desktop navigation depends entirely on physical input hardware, leaving little room for touchless or accessibility-focused control.",
      solution:
        "Built a real-time CPU-friendly Python pipeline with OpenCV and MediaPipe that tracks 21 hand landmarks and maps smoothed, debounced gestures to cursor movement, clicks, drag-and-drop, and vertical scrolling via PyAutoGUI.",
      highlights: [
        "Real-time single-hand tracking with live HUD (FPS, active gesture, status)",
        "Supports cursor smoothing, left/right/double clicks, click-and-drag, and scroll",
        "Cooldowns, debouncing, and Q/ESC emergency stop to prevent accidental triggers",
      ],
      technologies: ["Python", "OpenCV", "MediaPipe", "PyAutoGUI", "NumPy"],
      github: "https://github.com/SouhaibAziz37/AI-Virtual-Mouse",
      liveDemo: null,
    },
    {
      id: "conversational-ai",
      name: "Conversational AI",
      category: "Full-Stack Web & GenAI",
      status: "Completed",
      summary:
        "A multi-conversation AI web application built with Next.js, React, TypeScript, and the Google Gemini API.",
      problem:
        "Single-turn LLM prompts lose context quickly and make managing separate technical conversations difficult.",
      solution:
        "Developed a responsive Next.js and TypeScript chat application integrated with the Google Gemini API, featuring session-based chat memory, multi-conversation switching, and Markdown code formatting.",
      highlights: [
        "Multi-conversation history persisted in browser storage with instant switching",
        "Google Gemini API integration via server route with contextual conversation memory",
        "Markdown and syntax-friendly code block rendering with one-click copy",
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Google Gemini API",
      ],
      github: "https://github.com/SouhaibAziz37/Conversational-ai",
      liveDemo: null,
    },
    {
      id: "ai-copywriting-assistant",
      name: "AI Copywriting Assistant",
      category: "Generative AI",
      status: "Completed",
      summary:
        "A Python Generative AI application that transforms raw product descriptions into platform-specific marketing copy.",
      problem:
        "Adapting a single product brief across LinkedIn, Instagram, and Email while keeping tone and structure consistent takes repetitive manual effort.",
      solution:
        "Created a structured prompt-engineering workflow in Python backed by the Groq API to generate tailored copy variations across target platforms, tones, and configurable sampling parameters.",
      highlights: [
        "Channel-specific prompt templates for LinkedIn, Instagram, and Email",
        "Six selectable brand tones with configurable temperature, top-p, and variation count",
        "Environment-secured API configuration and clean modular Python architecture",
      ],
      technologies: [
        "Python",
        "Generative AI",
        "Groq API",
        "Prompt Engineering",
        "Pydantic",
      ],
      github: "https://github.com/SouhaibAziz37/AI-Copywriting-Assistant",
      liveDemo: null,
    },
    {
      id: "hand-tracking-filters",
      name: "Hand-Tracking Filters",
      category: "Computer Vision",
      status: "Completed",
      summary:
        "Interactive dual-hand computer vision system that renders dynamic visual filters anchored to live hand geometry.",
      problem:
        "Demonstrating multi-hand spatial tracking and gesture-controlled UI overlays in real-time webcam streams.",
      solution:
        "Combined MediaPipe two-hand landmark detection with OpenCV geometric rendering to dynamically size an interactive portal between both hands and cycle filters through closing gestures.",
      highlights: [
        "Simultaneous left/right hand landmark tracking with handedness resolution",
        "Dynamic geometric region computation from thumb and index fingertips",
        "Gesture-based filter switching rendered live over webcam video",
      ],
      technologies: ["Python", "OpenCV", "MediaPipe"],
      github: "https://github.com/SouhaibAziz37/Hand-Tracking-Filters",
      liveDemo: null,
    },
    {
      id: "nlp-spam-classifier",
      name: "NLP Spam Classifier",
      category: "Machine Learning",
      status: "Completed",
      summary:
        "Machine learning text classification system that detects spam messages using vectorization and Naive Bayes.",
      problem:
        "Filtering unsolicited spam text requires lightweight preprocessing and reliable probabilistic classification.",
      solution:
        "Implemented a supervised NLP pipeline in Python using text preprocessing, vectorization, and a Naive Bayes classifier to distinguish spam from legitimate messages.",
      highlights: [
        "End-to-end text cleaning and feature vectorization workflow",
        "Probabilistic Naive Bayes classification evaluated on labeled message data",
        "Clean, reproducible Python project structure",
      ],
      technologies: ["Python", "Scikit-learn", "NLP", "Naive Bayes"],
      github: "https://github.com/SouhaibAziz37/spam-classifier",
      liveDemo: null,
    },
  ] as ProjectItem[],

  terminal: {
    commands: [
      "help",
      "about",
      "skills",
      "projects",
      "github",
      "contact",
      "neofetch",
      "whoami",
      "date",
      "clear",
    ],
  },
};
