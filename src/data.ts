// Dynamically calculated engineering experience from May 2024 to present
export function calculateExperience(startDate = new Date(2024, 4, 1)) {
  const now = new Date();
  const diffMonths =
    (now.getFullYear() - startDate.getFullYear()) * 12 +
    (now.getMonth() - startDate.getMonth());
  const years = (diffMonths / 12).toFixed(1);
  const formatted = years.endsWith(".0") ? `${parseInt(years, 10)}` : years;
  return {
    months: diffMonths,
    yearsNumber: diffMonths / 12,
    yearsText: `${formatted} years`,
    yearsPlus: `${formatted}+ years`,
  };
}

export const exp = calculateExperience();

export const personal = {
  name: "Nukala Abhiram",
  title: "Software Engineer — React Native & React.js",
  location: "Hyd, IN",
  email: "abhiram.reddy122002@gmail.com",
  github: "https://github.com/AbhiramNukala",
  linkedin: "https://www.linkedin.com/in/nukala-abhiram-0a1828255",
  npm: "https://www.npmjs.com/~thedummyuser",
  summary: `Software Engineer with ${exp.yearsPlus} of experience building and shipping production React Native (iOS & Android) and React.js web applications in TypeScript. Strong in performance optimization, state management (Redux Toolkit, RTK Query, TanStack Query), Cashfree payments, background location & push notifications, Expo/EAS CI/CD, and native C++/JSI Nitro Modules; actively expanding into Go backend systems.`,
};

export const links = {
  email: personal.email,
  github: personal.github,
  linkedin: personal.linkedin,
  npm: personal.npm,
};

export const skills = {
  Languages: ["TypeScript", "JavaScript (ES6+)", "Go", "C++", "Java", "SQL"],
  "Mobile & Native": [
    "React Native (New Arch, Hermes)",
    "Expo (SDK 54, EAS Build/Update)",
    "Native Modules (C++ / Nitro / JSI)",
    "React Navigation",
    "Reanimated & Gesture Handler",
    "Background Location & Maps",
    "Deep Linking & OS Permissions",
  ],
  "Web & UI": [
    "React.js",
    "Vite",
    "React Router",
    "Material UI (MUI)",
    "Tailwind CSS",
    "HTML5 & CSS3",
  ],
  "State & Data": [
    "Redux Toolkit",
    "RTK Query",
    "TanStack Query",
    "Zustand",
    "Context API",
    "REST APIs & OpenAPI",
    "Axios",
  ],
  "Backend & Auth": [
    "Go (Fiber, Echo, GORM, SQLite)",
    "Role-Based Access Control (RBAC)",
    "JWT, Token Refresh & SecureStore",
    "Cashfree Payment Gateway",
    "Firebase FCM & APNs",
    "Sentry",
  ],
  "Testing & Tooling": [
    "Jest",
    "React Native Testing Library",
    "React DevTools Profiler",
    "GitHub Actions (CI/CD)",
    "Fastlane & OTA Updates",
    "Git, Linux & AWS",
    "Claude Code",
  ],
};

export const experience = [
  {
    company: "Mindwave AI Solutions",
    role: "Software Engineer (React Native & React.js)",
    period: "May 2024 – Present",
    place: "Hyderabad, India",
    projects: [
      {
        name: "MedicalShare",
        meta: "Healthcare React Native App (300+ Active Users · Google Play)",
        tech: [
          "React Native",
          "Expo SDK 54",
          "EAS Build/Update",
          "RTK Query",
          "React Navigation",
          "Cashfree",
          "Sentry",
          "Jest",
        ],
        points: [
          "Migrated the legacy bare React Native codebase to Expo SDK 54 and React Navigation; standardized EAS cloud builds, cutting Google Play and App Store release time from 4 hours to under 25 minutes.",
          "Migrated the data layer from Axios to RTK Query with automated cache invalidation to cut redundant API calls; profiled renders with React DevTools (React.memo, memoized selectors) to sustain 60 FPS list scrolling.",
          "Owned the Cashfree payment gateway integration end-to-end: checkout, deep-link redirects, payment verification, failure recovery, transaction history, and refunds, coordinating webhook validation with the backend.",
          "Set up Sentry monitoring, Jest tests in GitHub Actions CI/CD, and EAS Update OTA hotfixes, maintaining 99.5%+ crash-free sessions.",
        ],
      },
      {
        name: "SafeRoute",
        meta: "Road User & Responder Mobile Apps (Google Play)",
        tech: [
          "React Native",
          "Background Location",
          "Maps & Routing",
          "Concurrent Streaming",
          "Firebase FCM",
          "APNs",
        ],
        points: [
          "Built real-time workflows across both apps: continuous background location tracking, maps, markers, and routing, alongside Android/iOS location-permission and battery-optimization handling.",
          "Engineered concurrent API streaming of parallel telemetry and location data with reliable delivery over intermittent mobile networks.",
          "Implemented Firebase FCM and APNs push notification handling that processes simultaneous alerts without dropped, duplicated, or overwritten notifications.",
        ],
      },
      {
        name: "Musidy",
        meta: "Cross-Platform Music App & Web Dashboards (musidy.com)",
        tech: [
          "React Native",
          "React.js",
          "4-tier RBAC",
          "JWT Refresh",
          "Reanimated",
          "Gesture Handler",
        ],
        points: [
          "Architected a 4-tier RBAC system (Admin, Artist, User, Business / Moderator) across web, Android, and iOS with permission-based routing, protected routes, automated JWT refresh, and session management.",
          "Built React Native playback features (seek, skip, silence-skip, deep linking, and Reanimated/Gesture Handler interactions) shipped to Google Play and the App Store, increasing session duration by ~25%.",
          "Built React.js artist and admin dashboards supporting 300+ concurrent users, 100+ weekly song uploads, and content moderation workflows.",
        ],
      },
      {
        name: "Interval 360",
        meta: "AI-Assisted Anonymous Team Feedback & HR Platform (interval360.com)",
        tech: [
          "React.js",
          "TypeScript",
          "Vite",
          "Redux Toolkit",
          "RTK Query",
          "WebSockets",
          "MUI",
          "Tailwind CSS",
          "Formik & Yup",
        ],
        points: [
          "Owned the frontend UI across admin, user, and reporting pages for 3+ roles (employees, managers, executives), enabling teams to submit anonymous feedback with AI-driven severity tracking and automatic escalation to department heads.",
          "Built server-driven dynamic UI components, reports, and API-driven tables tailored to user permissions, cutting duplicate table code by ~60% across 10+ screens.",
          "Implemented a real-time WebSocket AI feedback chat interface that adapts dynamically per issue, alongside an admin AI rules page to configure evaluation and escalation rules.",
        ],
      },
      {
        name: "Estimate AI",
        meta: "AI Insurance & Property-Damage Estimation Platform (estimateai.tech)",
        tech: [
          "React.js",
          "TypeScript",
          "Vite",
          "Redux Toolkit",
          "RTK Query",
          "Verisk APIs",
          "Formik & Yup",
          "MUI",
          "Tailwind CSS",
        ],
        points: [
          "Built the React.js/TypeScript frontend and role-based access control (RBAC) for an insurance claims platform generating AI estimates for disaster and property-loss items, integrated with Xactimate and XactAnalysis via Verisk APIs.",
          "Implemented protected routes, validated file uploads, and RTK Query API integrations, partnering with design and QA teams to translate Figma specs into production UI.",
          "Ran client demos and stakeholder meetings to turn reports and feedback into shipped features, alongside automated CI/CD releases and peer code reviews (including validating AI-generated code) across a 4-developer team.",
        ],
      },
    ],
  },
  {
    company: "Makeroot",
    role: "React Native Intern",
    period: "Apr 2024 – May 2024",
    place: "Remote",
    projects: [
      {
        name: "Brahma Varidi",
        meta: "Mobile MVP",
        tech: ["React Native", "REST Auth", "Offline Storage", "Figma Conversion"],
        points: [
          "Shipped the Brahma Varidi mobile MVP as the sole engineer in 4 weeks, covering navigation, REST authentication, and offline data persistence.",
          "Converted 20+ Figma designs into responsive React Native screens with reusable components and form validation.",
        ],
      },
    ],
  },
];

export const education = {
  degree: "Bachelor of Technology in Electrical and Electronics Engineering",
  institution: "Malla Reddy Engineering College and Management Sciences",
  place: "Secunderabad, India",
  period: "2019 – 2024",
};

export const projects = [
  {
    title: "rn-udpb",
    subtitle: "C++/JSI Nitro Module",
    tag: "Open source · npm package",
    date: "Jul 2026",
    blurb:
      "Published an open-source UDP broadcast relay and local network-discovery package for React Native to npm, implementing native C++ socket code exposed through Nitro Modules (JSI) on iOS and Android to avoid bridge serialization overhead. Provided strict TypeScript definitions, configurable packet-filtering APIs, and an automated npm release pipeline.",
    stack: ["C++", "JSI", "Nitro Modules", "TypeScript", "React Native"],
    links: [
      { label: "GitHub", href: "https://github.com/AbhiramNukala/rn-udpb" },
      { label: "npm", href: "https://www.npmjs.com/package/rn-udpb" },
    ],
    install: "npm i rn-udpb",
  },
  {
    title: "Cosmos",
    subtitle: "Open-Source Mastodon Client",
    tag: "Open source · Mastodon client",
    date: "Jun – Sep 2026",
    blurb:
      "Built an open-source React Native Mastodon client featuring multi-feed timelines, full-text search, posting, media uploads and playback, and multi-account support. Generated type-safe API services from Mastodon's OpenAPI spec and used TanStack Query for request deduplication, optimistic updates, and background sync.",
    stack: ["React Native", "TanStack Query", "OpenAPI", "TypeScript"],
    links: [{ label: "Codeberg", href: "https://codeberg.org/kekekuku/Cosmos" }],
  },
];
