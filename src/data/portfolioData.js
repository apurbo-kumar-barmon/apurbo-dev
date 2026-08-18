import projactImg01 from "../assets/images/projact01.jpg";
import projactImg02 from "../assets/images/projact02.jpg";
import projactImg03 from "../assets/images/projact03.jpg";

export const APURBO_INFO = {
  name: "Apurbo Kumar Barmon",
  nameBn: "অপূর্ব কুমার বর্মন",
  titles: [
    "Frontend Developer",
    "React Developer",
    "JavaScript Specialist",
    "UI/UX Enthusiast",
    "Web Performance Craftsman",
  ],
  titlesBn: [
    "ফ্রন্টএন্ড ডেভেলপার",
    "রিয়্যাক্ট ডেভেলপার",
    "জাভাস্ক্রিপ্ট স্পেশালিস্ট",
    "ইউআই/ইউএক্স ডিজাইনার",
  ],
  bio: {
    en: "Passionate Frontend Developer with 2+ years of hands-on experience building modern, accessible, and high-performance web applications using React,  JavaScript, and Tailwind CSS. Specialized in craft-driven UI components, state management, and seamless backend integration.",
    bn: "২+ বছরের বাস্তব অভিজ্ঞতাসম্পন্ন প্যাশনেট ফ্রন্টএন্ড ডেভেলপার, যিনি রিয়্যাক্ট,  জাভাস্ক্রিপ্ট এবং টেলউইন্ড সিএসএস ব্যবহার করে আধুনিক, অ্যাক্সেসিবল এবং দ্রুতগতির ওয়েব অ্যাপ্লিকেশন তৈরিতে পারদর্শী।",
  },
  location: {
    en: "Dhaka, Bangladesh",
    bn: "ঢাকা, বাংলাদেশ",
  },
  email: "webapurbo@gmail.com",
  github: "https://github.com/apurbo-kumar-barmon",
  linkedin: "https://www.linkedin.com/in/apurbo-kumar-barmon/",
  twitter: "https://x.com/apurbokumar_dev",
  whatsapp: "+8801707454508",
  yearsExperience: "2+",
  projectsCompleted: "8",
  happyClients: "4",
  codeCommits: "950+",
};

export const UI_TRANSLATIONS = {
  navHome: { en: "Home", bn: "হোম" },
  navAbout: { en: "About", bn: "সম্পর্কে" },
  navSkills: { en: "Skills", bn: "দক্ষতা" },
  navExperience: { en: "Experience", bn: "অভিজ্ঞতা" },
  navProjects: { en: "Projects", bn: "প্রজেক্ট" },
  navServices: { en: "Services", bn: "সার্ভিস" },
  navResume: { en: "Resume", bn: "রিজিউমে" },
  navBlog: { en: "Articles", bn: "ব্লগ" },
  navContact: { en: "Contact", bn: "যোগাযোগ" },
  btnHireMe: { en: "Hire Me", bn: "হায়ার করুন" },
  btnDownloadResume: { en: "Download Resume", bn: "রিজিউমে ডাউনলোড" },
  btnViewProjects: { en: "View Projects", bn: "প্রজেক্ট দেখুন" },
  btnLiveDemo: { en: "Live Demo", bn: "লাইভ ডেমো" },
  btnSourceCode: { en: "GitHub Repo", bn: "গিটহাব কোড" },
  filterAll: { en: "All", bn: "সব" },
  aboutHeadline: {
    en: "Crafting High-Performance Digital Experiences",
    bn: "আধুনিক ওয়েব অভিজ্ঞতার ডিজিটাল রূপায়ণ",
  },
  statsExp: { en: "Years Experience", bn: "বছরের অভিজ্ঞতা" },
  statsProjects: { en: "Completed Projects", bn: "সম্পন্ন প্রজেক্ট" },
  statsClients: { en: "Satisfied Clients", bn: "সন্তুষ্ট ক্লায়েন্ট" },
  statsCommits: { en: "GitHub Commits", bn: "গিটহাব কমিট" },
  contactGetInTouch: {
    en: "Let's Build Something Great Together",
    bn: "আসুন একসাথে কিছু অসাধারণ তৈরি করি",
  },
  contactSendMsg: { en: "Send Message", bn: "বার্তা পাঠান" },
  servicesHeading: { en: "Services I Provide", bn: "যেসব সেবা আমি প্রদান করি" },
  calculatorTitle: {
    en: "Interactive Project Cost Estimator",
    bn: "ইন্টারেক্টিভ প্রজেক্ট বাজেট ক্যালকুলেটর",
  },
  quickQuote: { en: "Get Quick Quote", bn: "কোটেশন নিন" },
};

export const PROJECTS = [
  {
    id: "kanban-crud-flow",
    title: {
      en: "FlowBoard - Full-Stack Team Task & Kanban CRUD App",
      bn: "ফ্লোবোর্ড - ফুলস্ট্যাক টাস্ক ও কানবান সিআরইউডি অ্যাপ",
    },
    description: {
      en: "Responsive drag-and-drop task management application with column customization, priority tags, and history tracking.",
      bn: "ড্র্যাগ-অ্যান্ড-ড্রপ কানবান বোর্ড, প্রায়োরিটি ট্যাগ এবং টাস্ক ফিল্টারিং সহ টিম ম্যানেজমেন্ট অ্যাপ।",
    },
    longDescription: {
      en: "FlowBoard enables individuals and teams to organize projects with visual drag-and-drop columns, priority indicators, sub-task progress bars, search, tag filtering, and activity logs. Persists data efficiently with LocalStorage or backend MongoDB API.",
      bn: "ফ্লোবোর্ড কানবান বোর্ডের সাহায্যে দলের কাজগুলো সাজিয়ে তোলে। ড্র্যাগ-অ্যান্ড-ড্রপ, সাব-টাস্ক ট্র্যাকার এবং সার্চ অপশন রয়েছে।",
    },
    image: projactImg01,
    category: "CRUD",
    allCategories: ["React", "CRUD", "Dashboard", "Responsive"],
    techStack: [
      "React",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    features: {
      en: [
        "Interactive Drag-and-Drop board layout (To Do, In Progress, Review, Done)",
        "Full CRUD operations for tasks, subtasks, and priority labels",
        "Quick task search & filter by assignee or urgency tag",
        "Activity log timeline recording task status updates",
        "Clean responsive layout with touch support",
      ],
      bn: [
        "ড্র্যাগ-অ্যান্ড-ড্রপ কানবান বোর্ড (To Do, In Progress, Done)",
        "টাস্ক তৈরি, এডিট, ডিলিট এবং ট্যাগ করার পূর্ণাঙ্গ সুবিধা",
        "দ্রুত টাস্ক সার্চ এবং ফিল্টারিং",
        "অ্যাক্টিভিটি লগ টাইমলাইন ট্র্যাকিং",
        "মোবাইল ও ট্যাবলেট স্পর্শবান্ধব ডিজাইন",
      ],
    },
    githubUrl: "https://github.com/apurbokumar/flowboard-kanban-crud",
    liveUrl: "https://flowboard-crud.vercel.app",
    featured: false,
    stars: 28,
    forks: 6,
  },
  {
    id: "api-inspector-workbench",
    title: {
      en: "APILab - REST API Visualizer & Developer Workbench",
      bn: "এপিআই-ল্যাব - রেস্ট এপিআই ভিজ্যুয়ালাইজার ও টেস্ট টুল",
    },
    description: {
      en: "Developer web tool for inspecting, testing, and formatting REST API endpoints with header customization and response syntax highlighting.",
      bn: "রেস্ট এপিআই এন্ডপয়েন্ট টেস্ট, হেডার কাস্টমাইজেশন এবং জেসন ফরম্যাটিং এর চমৎকার টুল।",
    },
    longDescription: {
      en: "A browser-based API client built with React, Axios, and Tailwind. Enables frontend developers to test API endpoints, inspect status codes, view formatted JSON responses, save request collections, and generate fetch code snippets.",
      bn: "ব্রাউজার-ভিত্তিক এপিআই ক্লায়েন্ট অ্যাপ। যা ডেভেলপারদের এন্ডপয়েন্ট টেস্ট, জেসন দেখতে এবং কোড এক্সপোর্ট করতে সাহায্য করে।",
    },
    image: projactImg03,
    category: "API",
    allCategories: ["React", "API", "Tools", "Responsive"],
    techStack: ["React", "JavaScript", "Tailwind CSS", "Axios", "Prism.js"],
    features: {
      en: [
        "HTTP GET, POST, PUT, DELETE request executor",
        "Syntax-highlighted JSON response tree viewer",
        "Header & URL query param key-value builder",
        "Generate instant JavaScript fetch / Axios code snippets",
        "Save request history to browser storage",
      ],
      bn: [
        "GET, POST, PUT, DELETE রিকোয়েস্ট টেস্ট সুবিধা",
        "সিনট্যাক্স হাইলাইটেড জেসন আউটপুট প্রিভিউ",
        "কোয়ারি প্যারামিটার ও হেডার এডিটর",
        "এক ক্লিকে জাভাস্ক্রিপ্ট কোড এক্সপোর্ট",
        "হিস্ট্রি সেভ রাখার সুবিধা",
      ],
    },
    githubUrl: "https://github.com/apurbokumar/apilab-workbench",
    liveUrl: "https://apilab-workbench.vercel.app",
    featured: false,
    stars: 31,
    forks: 7,
  },
  {
    id: "skywave-weather-app",
    title: {
      en: "SkyWave - Live Weather & Air Quality Radar",
      bn: "স্কাইওয়েভ - লাইভ আবহাওয়া ও এয়ার কোয়ালিটি রাডার",
    },
    description: {
      en: "Sleek weather forecast web application featuring location search, hourly forecasts, UV index, and dynamic meteorological graphics.",
      bn: "লাইভ লোকেশন ওয়েদার ফোরকাস্ট, ঘণ্টার পূর্বাভাস, ইউভি ইনডেক্স এবং লাইভ গ্রাফিক্স অ্যাপ।",
    },
    longDescription: {
      en: "SkyWave delivers pinpoint weather telemetry using OpenWeather API, geolocation, and custom SVG animation. Includes 7-day extended forecasts, humidity gauges, wind compass, sunrise/sunset charts, and responsive glassmorphic cards.",
      bn: "স্কাইওয়েভ সঠিক আবহাওয়ার পূর্বাভাস প্রদান করে। এতে রয়েছে ৭ দিনের আবহাওয়ার পূর্বাভাস, বাতাসের গতি, আর্দ্রতা এবং সূর্যোদয়-সূর্যাস্ত ভিজ্যুয়ালাইজেশন।",
    },
    image: projactImg02,
    category: "Responsive",
    allCategories: ["React", "API", "Responsive", "Landing Page"],
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "OpenWeather API",
      "Lucide Icons",
    ],
    features: {
      en: [
        "Automatic user location detection & global city search",
        "Interactive 24-hour temperature & rain probability timeline",
        "Detailed air quality index (AQI) & weather metrics",
        "Dynamic background theme matching weather conditions",
        "Offline caching for last searched location",
      ],
      bn: [
        "স্বয়ংক্রিয় জিপিএস লোকেশন ও বিশ্বব্যাপী শহর সার্চ",
        "২৪ ঘণ্টার তাপমাত্রা ও বৃষ্টিপাতের পূর্বাভাস",
        "বায়ুর মান ইনডেক্স এবং আর্দ্রতা রিডিং",
        "আবহাওয়া অনুযায়ী পরিবর্তনশীল ইন্টারফেস",
        "অফলাইন ডেটা ক্যাশিং",
      ],
    },
    githubUrl: "https://github.com/apurbokumar/skywave-weather-react",
    liveUrl: "https://skywave-weather.vercel.app",
    featured: false,
    stars: 22,
    forks: 4,
  },
];

export const SKILL_CATEGORIES = [
  {
    key: "frontend",
    title: { en: "Frontend Technologies", bn: "ফ্রন্টএন্ড প্রযুক্তিসমূহ" },
    skills: [
      {
        name: "React",
        level: 92,
        experience: "2+ yrs",
        iconName: "Atom",
        description: {
          en: "Hooks, Context API, Redux Toolkit, Custom Hooks, Performance Tuning",
          bn: "হুকস, কনটেক্সট এপিআই, রিডাক্স টুলকিট, পারফরম্যান্স টিউনিং",
        },
        tags: ["Core", "Framework"],
      },
      {
        name: "JavaScript (ES6+)",
        level: 90,
        experience: "2.5 yrs",
        iconName: "Code2",
        description: {
          en: "Async/Await, Closures, DOM Manipulation, Prototypes, ES Modules",
          bn: "অ্যাসিঙ্ক/অ্যাওয়েট, ক্লোজার, ডিওএম ম্যানিপুলেশন, মোডিউল",
        },
        tags: ["Core", "Language"],
      },
      {
        name: "TypeScript",
        level: 85,
        experience: "1.5 yrs",
        iconName: "FileCode",
        description: {
          en: "Interfaces, Generics, Strict Typing, Utility Types, Declaration files",
          bn: "ইন্টারফেস, জেনেরিক্স, টাইপিং এবং স্পেসিফিকেশন",
        },
        tags: ["Core", "Language"],
      },
      {
        name: "Tailwind CSS",
        level: 95,
        experience: "2+ yrs",
        iconName: "Palette",
        description: {
          en: "Utility-first layout, Modern v4 CSS, Dark Mode, Custom Config",
          bn: "ইউটিলিটি লেআউট, ডার্ক মোড, রেসপনসিভ ডিজাইন",
        },
        tags: ["Styling"],
      },
      {
        name: "HTML5 & CSS3",
        level: 96,
        experience: "3 yrs",
        iconName: "Layout",
        description: {
          en: "Semantic Markup, Flexbox, CSS Grid, Custom Properties, Animations",
          bn: "সিম্যান্টিক মার্কআপ, ফ্লেক্সবক্স, সিএসএস গ্রিড, অ্যানিমেশন",
        },
        tags: ["Core"],
      },
      {
        name: "Bootstrap",
        level: 88,
        experience: "2 yrs",
        iconName: "LayoutGrid",
        description: {
          en: "Grid system, Utility classes, Custom Themes, Components",
          bn: "গ্রিড সিস্টেম, রেসপনসিভ ইউটিলিটি, উইজেটস",
        },
        tags: ["Styling"],
      },
      {
        name: "jQuery",
        level: 80,
        experience: "2 yrs",
        iconName: "Terminal",
        description: {
          en: "Legacy code refactoring, Event handling, DOM operations, Ajax",
          bn: "ডিওয়াওএম অপারেশন, ইভেন্ট হ্যান্ডলিং, এজ্যাক্স",
        },
        tags: ["Legacy"],
      },
    ],
  },
  {
    key: "tools",
    title: { en: "Tools & Ecosystem", bn: "টুলস এবং ইকোসিস্টেম" },
    skills: [
      {
        name: "Git & GitHub",
        level: 90,
        experience: "2.5 yrs",
        iconName: "GitBranch",
        description: {
          en: "Branching, Pull Requests, Merge Conflict Resolution, Actions",
          bn: "ব্রাঞ্চিং, পুল রিকোয়েস্ট, মার্জ কনফ্লিক্ট সমাধান",
        },
        tags: ["VCS"],
      },
      {
        name: "VS Code",
        level: 95,
        experience: "3 yrs",
        iconName: "TerminalSquare",
        description: {
          en: "Extensions, Debugging, ESLint, Prettier, Snippets setup",
          bn: "এক্সটেনশনস, ডিবাগিং এবং প্রিটিয়ার কনফিগারেশন",
        },
        tags: ["IDE"],
      },
      {
        name: "Figma",
        level: 84,
        experience: "2 yrs",
        iconName: "Figma",
        description: {
          en: "UI Specs conversion, Auto Layout inspection, Prototyping",
          bn: "ইউআই ডিজাইন কনভার্সন, অটো-লেআউট ইনস্পেকশন",
        },
        tags: ["Design"],
      },
    ],
  },
];

export const EXPERIENCES = [
  {
    id: "exp-frontend-dev",
    role: {
      en: "Frontend React Developer",
      bn: "ফ্রন্টএন্ড রিয়্যাক্ট ডেভেলপার",
    },
    company: { en: "TechVibe Solutions", bn: "টেকভাইব সলিউশনস" },
    period: "2024 - Present",
    location: { en: "Dhaka, Bangladesh (Hybrid)", bn: "ঢাকা, বাংলাদেশ" },
    type: "Full-time",
    description: {
      en: "Leading client-facing frontend application development with React, TypeScript, and Tailwind CSS. Enhancing core performance and UI consistency.",
      bn: "রিয়্যাক্ট, টাইপস্ক্রিপ্ট এবং টেলউইন্ড দিয়ে আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরি ও পারফরম্যান্স অপটিমাইজেশন।",
    },
    responsibilities: {
      en: [
        "Developed 8+ responsive web apps with high Lighthouse scores (95+)",
        "Built reusable modular component library reducing UI design debt by 30%",
        "Integrated complex RESTful APIs with Axios and React Query for asynchronous state synchronization",
        "Collaborated closely with UI designers on Figma-to-React fidelity checks",
      ],
      bn: [
        "৯৫+ লাইটহাউস স্কোর সহ ৮টিরও বেশি ওয়েব অ্যাপ্লিকেশন সফলভাবে ডেলিভারি",
        "পুনর্ব্যবহারযোগ্য রি-ইউজেবল কম্পোনেন্ট লাইব্রেরি তৈরি",
        "রেস্ট এপিআই ও অ্যাসিঙ্ক্রোনাস স্টেট সিঙ্ক্রোনাইজেশন",
        "ফিগমা টু রিয়্যাক্ট ডিজাইন পিক্সেল পারফেক্ট কনভার্সন",
      ],
    },
    techStack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Redux",
      "Axios",
      "Figma",
    ],
  },
  {
    id: "exp-jr-dev",
    role: { en: "Junior Web Developer", bn: "জুনিয়র ওয়েব ডেভেলপার" },
    company: { en: "SoftCraft Interactive", bn: "সফটক্রাফট ইন্টারেক্টিভ" },
    period: "2023 - 2024",
    location: { en: "Remote", bn: "রিমোট" },
    type: "Contract",
    description: {
      en: "Crafted dynamic landing pages, client dashboards, and custom JavaScript plugins. Refactored legacy UI components for better mobile viewports.",
      bn: "ডায়নামিক ল্যান্ডিং পেজ, ক্লায়েন্ট ড্যাশবোর্ড এবং জাভাস্ক্রিপ্ট প্লাগইন তৈরি ও রিফ্যাক্টরিং।",
    },
    responsibilities: {
      en: [
        "Converted legacy Bootstrap themes into modern utility-first Tailwind CSS layouts",
        "Implemented cross-browser compatibility fixes for Chrome, Firefox, and Safari",
        "Optimized page load speed by lazy loading assets and minimizing bundle sizes",
        "Participated in code reviews and weekly team sprint planning",
      ],
      bn: [
        "পুরানো বুটস্ট্র্যাপ থিমকে টেলউইন্ড সিএসএস-এ রূপান্তর",
        "বিভিন্ন ব্রাউজার সামঞ্জস্যতা ও বাগ ফিক্সিং",
        "লেজি লোডিং ও অ্যাসেট সাইজ কমিয়ে লোড স্পিড বৃদ্ধি",
        "কোড রিভিউ এবং স্প্রিন্ট মিটিং পরিচালনা",
      ],
    },
    techStack: [
      "JavaScript (ES6)",
      "React",
      "HTML5/CSS3",
      "Bootstrap",
      "Git",
      "REST APIs",
    ],
  },
  {
    id: "exp-freelance",
    role: {
      en: "Freelance Frontend Developer",
      bn: "ফ্রিলাঞ্চ ফ্রন্টএন্ড ডেভেলপার",
    },
    company: {
      en: "Upwork & Local Clients",
      bn: "আপওয়ার্ক ও লোকাল ক্লায়েন্ট",
    },
    period: "2022 - 2023",
    location: { en: "Self-Employed", bn: "স্বনির্ভর" },
    type: "Freelance",
    description: {
      en: "Delivered custom landing pages, bug fixes, e-commerce frontends, and API integrations for international and local clients.",
      bn: "আন্তর্জাতিক ও স্থানীয় ক্লায়েন্টদের জন্য কাস্টম ওয়েব পেজ, বাগ ফিক্স এবং এপিআই সংযোগ কাজ।",
    },
    responsibilities: {
      en: [
        "Built 10+ pixel-perfect landing pages with smooth scroll and micro-animations",
        "Solved layout bugs and responsive UI defects within 24-hour turnaround times",
        "Maintained 100% client satisfaction rate across freelance projects",
      ],
      bn: [
        "১০টির বেশি পিক্সেল-পারফেক্ট ল্যান্ডিং পেজ ডিজাইন",
        "২৪ ঘণ্টার মধ্যে রেসপনসিভ বাগ এবং লেআউট সমস্যার সমাধান",
        "ক্লায়েন্ট সন্তুষ্টি এবং ইতিবাচক রিভিউ অর্জন",
      ],
    },
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "jQuery",
      "Figma",
      "GitHub",
    ],
  },
];

export const SERVICES = [
  {
    id: "service-frontend",
    icon: "Code",
    title: { en: "Frontend Development", bn: "ফ্রন্টএন্ড ডেভেলপমেন্ট" },
    description: {
      en: "Building clean, scalable, and responsive user interfaces using modern HTML5, CSS3, JavaScript, and React.",
      bn: "আধুনিক রিয়্যাক্ট ও সিএসএস দিয়ে স্কেল্যাবল ও দৃষ্টিনন্দন ওয়েব ইন্টারফেস তৈরি।",
    },
    features: {
      en: [
        "Pixel-perfect translation",
        "Clean architecture",
        "SEO-friendly semantic HTML",
        "Cross-browser tested",
      ],
      bn: [
        "পিক্সেল পারফেক্ট কনভার্সন",
        "ক্লিন আর্কিটেকচার",
        "এসইও বান্ধব এইচটিএমএল",
        "ব্রাউজার টেস্টিং",
      ],
    },
    startingPrice: 150,
  },
  {
    id: "service-react",
    icon: "Atom",
    title: { en: "React Application Dev", bn: "রিয়্যাক্ট অ্যাপ ডেভেলপমেন্ট" },
    description: {
      en: "Creating high-performance Single Page Applications (SPAs) with state management, custom hooks, and API integration.",
      bn: "স্টেট ম্যানেজমেন্ট, কাস্টম হুকস এবং দ্রুতগতিসম্পন্ন সিঙ্গেল পেজ রিয়্যাক্ট অ্যাপ।",
    },
    features: {
      en: [
        "React 19 / Vite ecosystem",
        "Redux / Context state",
        "Custom hooks logic",
        "Lightning fast navigation",
      ],
      bn: [
        "রিয়্যাক্ট ১৯ ইকোসিস্টেম",
        "স্টেট ম্যানেজমেন্ট",
        "কাস্টম হুকস লজিক",
        "দ্রুত লোডিং স্পিড",
      ],
    },
    startingPrice: 250,
  },
  {
    id: "service-responsive",
    icon: "Smartphone",
    title: { en: "Responsive Website Design", bn: "রেসপনসিভ ওয়েবসাইট ডিজাইন" },
    description: {
      en: "Ensuring your website renders perfectly across smartphones, tablets, laptops, and ultra-wide desktop monitors.",
      bn: "স্মার্টফোন, ট্যাবলেট ও ডেস্কটপ সহ সকল ডিভাইসে ওয়েবসাইটের নিখুঁত প্রদর্শন নিশ্চিতকরণ।",
    },
    features: {
      en: [
        "Mobile-first Tailwind CSS",
        "Touch-friendly navigation",
        "Adaptive fluid typography",
        "Zero layout shifts",
      ],
      bn: [
        "মোবাইল-ফার্স্ট ডিজাইন",
        "টাচ-বান্ধব ইন্টারফেস",
        "ফ্লুইড ফন্ট স্কেলিং",
        "লেআউট অপটিমাইজেশন",
      ],
    },
    startingPrice: 120,
  },
  {
    id: "service-landing",
    icon: "Rocket",
    title: {
      en: "High-Converting Landing Pages",
      bn: "হাই-কনভার্টিং ল্যান্ডিং পেজ",
    },
    description: {
      en: "Crafting visually captivating landing pages designed to showcase SaaS products, portfolios, and marketing campaigns.",
      bn: "পণ্য ও সার্ভিসের প্রচারের জন্য দৃষ্টিআকর্ষক ও হাই-কনভার্টিং ল্যান্ডিং পেজ।",
    },
    features: {
      en: [
        "Fast load speeds",
        "Framer Motion animations",
        "Clear CTA button flows",
        "Form integration",
      ],
      bn: [
        "দ্রুত লোডিং টাইম",
        "অ্যানিমেশন ইফেক্ট",
        "ক্লিয়ার সিটিএ বোতাম",
        "ফর্ম ইন্টিগ্রেশন",
      ],
    },
    startingPrice: 180,
  },
  {
    id: "service-bugfixing",
    icon: "Bug",
    title: { en: "Bug Fixing & Optimization", bn: "বাগ ফিক্সিং ও অপটিমাইজেশন" },
    description: {
      en: "Debugging frontend crashes, resolving layout glitches, fixing broken state logic, and boosting Lighthouse performance scores.",
      bn: "ফ্রন্টএন্ড এরর সমাধান, রেসপনসিভ ফিক্স এবং স্পিড ও পারফরম্যান্স বাড়ানো।",
    },
    features: {
      en: [
        "Lighthouse 90+ score boost",
        "Layout shift (CLS) fixes",
        "React re-render tuning",
        "Memory leak audits",
      ],
      bn: [
        "লাইথহাউস স্কোর বৃদ্ধি",
        "সিএলএস বাগ সমাধান",
        "রিয়্যাক্ট পারফরম্যান্স ফিক্স",
        "মেমরি লিক চেক",
      ],
    },
    startingPrice: 80,
  },
  {
    id: "service-api",
    icon: "Zap",
    title: {
      en: "REST API & Third-Party Integration",
      bn: "এপিআই ও থার্ড-পার্টি ইন্টিগ্রেশন",
    },
    description: {
      en: "Connecting frontends smoothly with backend REST APIs, payment processors, external services, and headless CMS.",
      bn: "ব্যাকএন্ড রেস্ট এপিআই, পেমেন্ট গেটওয়ে এবং এক্সটার্নাল সার্ভিস ইন্টিগ্রেশন।",
    },
    features: {
      en: [
        "Axios / Fetch sync",
        "OAuth & Authentication",
        "Error boundary guards",
        "Data transformation",
      ],
      bn: [
        "অ্যাসিঙ্ক এপিআই ডেটা ফ্রেচ",
        "অ অথেনটিকেশন ফ্লো",
        "এরর হ্যান্ডলিং",
        "ডেটা ফিল্টারিং",
      ],
    },
    startingPrice: 160,
  },
];

export const BLOG_POSTS = [
  {
    id: "post-react-19-hooks",
    title: {
      en: "Mastering React 19: New Hooks, Actions, and Optimistic UI",
      bn: "রিয়্যাক্ট ১৯ মাস্টারক্লাস: নতুন হুকস, অ্যাকশন এবং পারফরম্যান্স",
    },
    excerpt: {
      en: "Explore how React 19 simplifies form handling, pending states, and async state mutations with useActionState and useOptimistic.",
      bn: "কীভাবে রিয়্যাক্ট ১৯ ফর্ম হ্যান্ডলিং ও অ্যাসিঙ্ক স্টেট মিউটেশনকে সহজ করেছে তা জেনে নিন।",
    },
    content: {
      en: `React 19 brings powerful new primitives that fundamentally improve how frontend developers handle asynchronous mutations and form workflows.

### 1. Simplified Forms with useActionState
Previously, managing pending states, error messages, and form submissions required verbose useState and useEffect calls. With \`useActionState\`, state updates are directly bound to action dispatches with built-in loading flags.

### 2. Instant Feedback with useOptimistic
Optimistic UI updates give users immediate feedback before the network request completes. \`useOptimistic\` allows developers to temporarily reflect anticipated data in the UI and automatically roll back if the backend returns an error.

### Key Takeaways
* Reduced boilerplate code for form logic.
* Smoother user interactions with optimistic feedback.
* Better JavaScript inference out of the box.`,
      bn: `রিয়্যাক্ট ১৯ নিয়ে এসেছে বেশ কিছু চমৎকার নতুন ফিচার যা ফ্রন্টএন্ড ডেভেলপারদের কাজকে আরও সহজ ও সাবলীল করে দেয়।

### ১. useActionState দিয়ে সহজ ফর্ম হ্যান্ডলিং
পূর্বে ফর্ম লোডিং স্টেট এবং এরর মেসেজ হ্যান্ডল করার জন্য একাধিক useState লিখতে হতো। এখন useActionState দিয়ে সহজেই এটি সমাধান করা যায়।

### ২. useOptimistic এর মাধ্যমে ইনস্ট্যান্ট রেসপন্স
ব্যবহারকারীর ক্লিকের সাথেই সাথে রেসপন্স দেখানোর জন্য ব্যবহার করা হয় useOptimistic.`,
    },
    date: "July 24, 2026",
    readTime: "5 min read",
    category: "React",
    tags: ["React 19", "JavaScript", "Frontend"],
    image: "src/assets/images/project_ecommerce_1785732471117.jpg",
  },
  {
    id: "post-tailwind-v4",
    title: {
      en: "Building Glassmorphic Dark UI Layouts with Tailwind CSS v4",
      bn: "টেলউইন্ড সিএসএস v4 দিয়ে গ্লাসমোরফিক ডার্ক ইউআই লেআউট তৈরি",
    },
    excerpt: {
      en: "A step-by-step practical guide to crafting premium backdrop blurs, glow borders, and responsive grid layouts.",
      bn: "প্রিমিয়াম গ্লাস ইফেক্ট, গ্লো বর্ডার এবং রেসপনসিভ গ্রিড তৈরির সহজ নির্দেশিকা।",
    },
    content: {
      en: `Glassmorphism continues to be a staple aesthetic for modern developer portfolios and SaaS dashboards.

### Why Glassmorphism Works
Glassmorphism creates depth by mimicking translucent frosted glass panels floating over subtle background gradients.

### Core Tailwind v4 CSS Utilities
* **Backdrop Blur:** \`backdrop-blur-md\` or \`backdrop-blur-xl\`
* **Translucent Surfaces:** \`bg-slate-900/60\` or \`bg-white/10\`
* **Subtle Hairline Borders:** \`border border-white/10\`

### Pro Tip for Dark Mode
Combine subtle cyan and violetradial gradients under backdrop blurred panels to create stunning neon depth without distracting the reader.`,
      bn: `গ্লাসমোরফিজম ইউআই একটি চমৎকার আধুনিক থিম যা পোর্টফোলিও ও ড্যাশবোর্ডে আলাদা মাত্রা যোগ করে।

### প্রয়োজনীয় সিএসএস প্রপার্টি
* ব্যাকড্রপ ব্লার (Backdrop Blur)
* ট্রান্সলুসেন্ট কালার এবং বর্ডার`,
    },
    date: "June 12, 2026",
    readTime: "4 min read",
    category: "CSS / Styling",
    tags: ["Tailwind CSS", "UI Design", "Glassmorphism"],
    image: "src/assets/images/project_ai_studio_1785732499165.jpg",
  },
];
