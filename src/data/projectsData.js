export const projectsData = [
  {
    id: 3,
    slug: "macflow",
    title: "MacFlow",
    subtitle: "Trackpad gestures and a smarter Mac notch",
    description:
      "Native macOS utility for Apple silicon — Dynamic Island widgets, trackpad gestures, a file shelf, clipboard history, and everyday Mac controls in one app.",
    seoTitle: "MacFlow Case Study — macOS Notch Utility and Trackpad Gestures",
    seoDescription:
      "Case study: Alfayad Shameer built MacFlow — a native Swift and SwiftUI macOS utility for Apple silicon with Dynamic Island widgets, trackpad gestures, a file shelf, clipboard history, and a Next.js product site.",
    keywords: [
      "MacFlow",
      "MacFlow case study",
      "macOS notch utility",
      "Dynamic Island macOS",
      "trackpad gestures Mac",
      "Swift SwiftUI Mac app",
      "Apple silicon utility",
      "Alfayad Shameer projects",
      "macOS file shelf clipboard",
    ],
    image: "/projects/macflow/thumbnail.png",
    imageWidth: 2752,
    imageHeight: 1536,
    gallery: ["/projects/macflow/thumbnail.png"],
    tone: "light",
    fallbackIcon: "Laptop",
    gradient: "from-neutral-100 to-white",
    badge: "LIVE",
    badgeColor: "bg-neutral-900",
    link: "https://macflow.clawdage.com",
    technologies: ["Swift", "SwiftUI", "macOS", "Next.js"],
    status: "live",
    overview:
      "MacFlow is a native macOS utility for Apple silicon, running on macOS 13 or later. I built the Swift and SwiftUI app and the Next.js product site. It brings widgets to the notch or menu bar, turns the trackpad into a control surface, and keeps a file shelf, clipboard history, focus timer, media controls, and system tools in one place. The Mac app runs without an account, ads, or tracking. Clipboard history and files stay on the Mac. Version 1.0.0 is a developer preview and is not notarized.",
    challenges: [
      "Putting everyday Mac controls in the notch without getting in the way of normal use",
      "Turning trackpad edges, corners, and taps into reliable actions with haptics",
      "Keeping clipboard history and held files on the Mac",
      "Shipping a developer preview that people can install from the product site",
    ],
    solutions: [
      "Built a native Swift and SwiftUI app with widgets that open from the notch or menu bar",
      "Added edge slides for brightness and volume, plus hot corners, taps, and per-app exclusions",
      "Stored clipboard history locally, off by default, with app exclusions and retention the user controls",
      "Published the Next.js product site at macflow.clawdage.com with download and install steps",
    ],
    features: [
      "Dynamic Island widgets on the notch or menu bar, including Macs without a notch",
      "Trackpad edge slides for brightness and volume, with the cursor frozen while sliding",
      "File shelf that holds file references so originals are never moved",
      "Searchable clipboard history and snippets, stored locally when enabled",
      "Focus timer, calendar and reminders, scratchpad, and tasks",
      "Media controls, shortcuts, CPU and memory, battery, and AirPods charge",
      "Local tools for JSON, Base64, URL encoding, and Unix timestamps",
      "No account, ads, or tracking; features and permissions can be switched off",
    ],
    faq: [
      {
        question: "What is MacFlow?",
        answer:
          "A native macOS utility for Apple silicon. It adds Dynamic Island widgets to the notch or menu bar, trackpad gestures for brightness and volume, a file shelf, clipboard history, a focus timer, and other everyday Mac controls in one app.",
      },
      {
        question: "Which Macs can run MacFlow?",
        answer:
          "Apple silicon Macs running macOS 13.0 or later. Intel Macs are not supported. The island also works on displays without a notch, using the menu bar area.",
      },
      {
        question: "What permissions does MacFlow need?",
        answer:
          "Keyboard actions and window switching may require Accessibility. Calendar, Reminders, Bluetooth, and audio access depend on the features you turn on. Every feature can be switched off.",
      },
      {
        question: "Where is clipboard history stored?",
        answer:
          "History is off by default. If enabled, entries stay on the Mac. You can exclude apps, set an expiry, and clear the history. Clipboard history and files never leave the Mac.",
      },
      {
        question: "Does MacFlow need an account?",
        answer: "No. The Mac app runs without an account, ads, or tracking.",
      },
      {
        question: "Is MacFlow affiliated with Apple?",
        answer:
          "No. MacFlow is an independent app and is not affiliated with or endorsed by Apple. Mac, MacBook, and macOS are trademarks of Apple Inc.",
      },
      {
        question: "Where can I see it live?",
        answer: "https://macflow.clawdage.com",
      },
    ],
    results: [
      "Live product site at https://macflow.clawdage.com",
      "Developer preview 1.0.0 for Apple silicon and macOS 13 or later",
      "Native app in Swift and SwiftUI, with a Next.js product site",
    ],
    duration: "2026",
    role: "macOS and Product Developer",
    year: "2026",
  },
  {
    id: 1,
    slug: "hybridpro",
    title: "HybridPro",
    subtitle: "Gym workout tracker & coaching",
    description:
      "Marketing site and Flutter workout tracker for Hybrid Pro — personal coaching online and in Bengaluru, with workouts, meals, macros, and progress tracking on Android and iOS.",
    seoTitle: "HybridPro Case Study — Fitness Coaching Site & Flutter Tracker App",
    seoDescription:
      "Case study: Alfayad Shameer built HybridPro — a Next.js marketing site and Flutter gym workout tracker (Android & iOS) with Nest.js, Supabase, Redis, and PostgreSQL for Hybrid Pro coaching in Bengaluru and online.",
    keywords: [
      "HybridPro",
      "Hybrid Pro",
      "HybridPro case study",
      "fitness app developer",
      "Flutter gym workout tracker",
      "Next.js fitness website",
      "personal coaching Bengaluru",
      "Nest.js Supabase Redis PostgreSQL",
      "Alfayad Shameer projects",
      "full-stack fitness product",
    ],
    image: "/projects/hybridpro/thumbnail.png",
    imageWidth: 2752,
    imageHeight: 1536,
    gallery: ["/projects/hybridpro/thumbnail.png"],
    screenshots: [
      {
        src: "/projects/hybridpro/screenshots/home-dashboard.png",
        title: "Home dashboard",
        text: "Today's workout, meal check-ins, and steps in one place so clients know what to do next.",
      },
      {
        src: "/projects/hybridpro/screenshots/daily-targets.png",
        title: "Daily targets",
        text: "Steps, calories, duration, water, weight, and heart rate targets, plus reminders for progress photos.",
      },
      {
        src: "/projects/hybridpro/screenshots/steps-stats.png",
        title: "Steps & activity",
        text: "Weekly step charts with calories burned, active minutes, and heart rate context.",
      },
      {
        src: "/projects/hybridpro/screenshots/progress-photos.png",
        title: "Progress photos",
        text: "A photo timeline for check-ins so clients and coaches can see change over time.",
      },
      {
        src: "/projects/hybridpro/screenshots/meals-stats.png",
        title: "Nutrition stats",
        text: "Weekly meal calories with intake, water, weight, and protein / carbs / fat totals.",
      },
      {
        src: "/projects/hybridpro/screenshots/meals-hub.png",
        title: "Meals hub",
        text: "Calorie tracker, hydration challenge, coach meal plan, and today's meals in one screen.",
      },
      {
        src: "/projects/hybridpro/screenshots/meal-detail.png",
        title: "Meal detail",
        text: "Each meal shows macros, portions, and ingredients, with a clear Taken status for check-ins.",
      },
    ],
    tone: "dark",
    fallbackIcon: "Dumbbell",
    gradient: "from-neutral-800/20 to-neutral-950/20",
    badge: "LIVE",
    badgeColor: "bg-neutral-900",
    link: "https://hybridpro.in",
    technologies: [
      "Next.js",
      "Nest.js",
      "Supabase",
      "Redis",
      "PostgreSQL",
      "Flutter",
      "Android",
      "iOS",
    ],
    status: "live",
    overview:
      "HybridPro is a fitness coaching product for Hybrid Pro. I built the Next.js marketing website (coaching plans, nutrition messaging, training styles, booking/contact) and the Flutter workout tracker for Android and iOS. The app covers workouts, meals, progress, meal photos, coach chat, and subscriptions, backed by Nest.js, Supabase, Redis, and PostgreSQL. Health Connect steps and heart rate stay on the device.",
    challenges: [
      "Pairing a conversion-focused marketing site with a real coaching and workout product",
      "Building a Flutter app that works on both Android and iOS for workouts, meals, and progress",
      "Supporting nutrition macros, check-ins, and subscription/account flows",
      "Keeping sensitive health signals (steps, heart rate) on-device while syncing coaching data",
    ],
    solutions: [
      "Shipped a Next.js marketing site with clear coaching and nutrition storytelling for Bengaluru and online clients",
      "Built the Hybrid Pro tracker in Flutter for Android and iOS with workouts, meals, and progress",
      "Used Nest.js with PostgreSQL, Redis, and Supabase for APIs, auth, and real-time coaching data",
      "Documented account deletion and kept Health Connect metrics local to the phone",
    ],
    features: [
      "Marketing site for personal coaching online and in Bengaluru",
      "Training styles: strength, bodybuilding, conditioning, mobility, fat loss",
      "Personalised macros, meal frameworks, and weekly check-ins",
      "Flutter workout tracker for Android and iOS",
      "Workouts, meals, progress, meal photos, and coach chat",
      "Subscriptions and in-app account deletion",
      "Health Connect steps and heart rate stay on-device",
    ],
    faq: [
      {
        question: "What did you build for HybridPro?",
        answer:
          "The Next.js marketing website and the Flutter gym workout tracker for Android and iOS, plus the Nest.js, Supabase, Redis, and PostgreSQL backend that powers coaching data.",
      },
      {
        question: "Is HybridPro only a website?",
        answer:
          "No. The site markets Hybrid Pro coaching online and in Bengaluru, and the companion app tracks workouts, meals, progress, chat, and subscriptions.",
      },
      {
        question: "Which platforms does the app support?",
        answer: "Android and iOS, built with Flutter.",
      },
      {
        question: "Where can I see it live?",
        answer: "The marketing site is live at https://hybridpro.in.",
      },
    ],
    results: [
      "Live marketing site at https://hybridpro.in",
      "Android and iOS tracker app for Hybrid Pro clients",
      "End-to-end stack: Next.js, Nest.js, Supabase, Redis, PostgreSQL, Flutter",
    ],
    duration: "Ongoing",
    role: "Full-Stack & Mobile Developer",
    year: "2025",
  },
  {
    id: 2,
    slug: "zyvault",
    title: "ZyVault",
    subtitle: "Talk-to-track expense app",
    description:
      "Android expense tracker you talk to — speak or type spends, catch UPI and bank alerts on-device, budgets, goals, offline sync, plus a Next.js product site.",
    seoTitle: "ZyVault Case Study — Talk-to-Track Android Expense App",
    seoDescription:
      "Case study: Alfayad Shameer built ZyVault — a Flutter Android expense tracker you talk to, with Nest.js, PostgreSQL, Redis, Supabase, and a Next.js product site. Voice/chat spends, UPI alerts on-device, budgets, offline sync.",
    keywords: [
      "ZyVault",
      "ZyVault case study",
      "talk to track expense app",
      "voice expense tracker Android",
      "Flutter expense app India",
      "UPI SMS expense tracker",
      "Nest.js Flutter finance app",
      "personal finance app developer",
      "Alfayad Shameer projects",
      "offline expense tracker",
    ],
    image: "/projects/zyvault/thumbnail.png",
    imageWidth: 2752,
    imageHeight: 1536,
    gallery: ["/projects/zyvault/thumbnail.png"],
    tone: "dark",
    fallbackIcon: "Wallet",
    gradient: "from-emerald-600/20 to-teal-800/20",
    badge: "LIVE",
    badgeColor: "bg-emerald-700",
    link: "https://zyvault.clawdage.com",
    technologies: [
      "Flutter",
      "Android",
      "Nest.js",
      "PostgreSQL",
      "Redis",
      "Supabase",
      "Next.js",
    ],
    status: "live",
    overview:
      "ZyVault is a personal finance Android app for everyday rupees. Users speak or type spends (English, Malayalam, Hinglish), confirm lines before save, catch bank SMS and UPI alerts on the phone, set budgets and goals, ask the chat about their month, and keep records offline. I built the Flutter Android app, Nest.js backend with PostgreSQL, Redis, and Supabase, and the Next.js product website. ZyVault does not move or hold money.",
    challenges: [
      "Making money entry as fast as speaking a natural sentence",
      "Reading bank SMS and UPI alerts privately on-device",
      "Offline-first records that sync when the connection returns",
      "Clear product site and install flow before Play Store listing",
    ],
    solutions: [
      "Voice and chat intake with confirm-before-save for every line",
      "On-device SMS/UPI alert reading with spam sender controls",
      "Local-first Flutter storage with Nest.js sync via PostgreSQL, Redis, and Supabase",
      "Next.js marketing and install site at zyvault.clawdage.com",
    ],
    features: [
      "Speak or type spends in English, Malayalam, or Hinglish",
      "Bill photo and bank statement PDF import with confirm",
      "Bank SMS and GPay, PhonePe, Paytm, BHIM, CRED alerts on-device",
      "Budgets, savings goals, plans, reminders, and debt tracking",
      "Chat Q&A, charts, forecast, and safe-to-spend estimates",
      "Home-screen widget and biometric lock",
      "Works offline; syncs when back online",
      "Next.js product site with download / install steps",
    ],
    faq: [
      {
        question: "Does ZyVault move or hold money?",
        answer:
          "No. It is a personal ledger for cash and bank accounts you add yourself. Paying someone still happens in your bank or UPI app.",
      },
      {
        question: "Which platforms is ZyVault on?",
        answer:
          "Android only for now (Flutter). The product website is Next.js. Download is from the site — not on the Play Store yet.",
      },
      {
        question: "What stack did you use?",
        answer:
          "Flutter for the Android app, Nest.js with PostgreSQL, Redis, and Supabase for the backend, and Next.js for the product site.",
      },
      {
        question: "Where can I see it live?",
        answer: "https://zyvault.clawdage.com",
      },
    ],
    results: [
      "Live product site at https://zyvault.clawdage.com",
      "Android app available for direct download from the site",
      "Full stack: Flutter, Nest.js, PostgreSQL, Redis, Supabase, Next.js",
    ],
    duration: "Ongoing",
    role: "Full-Stack & Android Developer",
    year: "2025",
  },
];

export const getProjectBySlug = (slug) => {
  return projectsData.find((project) => project.slug === slug);
};

export const getProjectById = (id) => {
  return projectsData.find((project) => project.id === parseInt(id));
};

export const getAllProjects = () => {
  return projectsData;
};
