export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  year: string;
  summary: string;
  tagline: string;
  role: string;
  gallery: { src: string; alt: string }[];
  tech: string[];
  contribution: string;
  image?: string;
  imageAlt?: string;
  glyph?: string;
  live?: string;
  github: { label: string; url: string }[];
  caseStudy: {
    intro: string;
    problem: string;
    overview: string[];
    role: string[];
    architecture: { title: string; body: string }[];
    decisions: { title: string; body: string }[];
    challenges: { challenge: string; solution: string }[];
  };
};

// Every claim below is taken from the project repositories (package files,
// folder structure, docs and commit history). Nothing here is a metric
// or a client claim.
export const projects: Project[] = [
  {
    slug: 'electric-today',
    tagline: 'Your power usage, in your pocket.',
    role: 'Flutter app + API',
    gallery: [],
    index: '01',
    name: 'Electric Today',
    category: 'Mobile application',
    year: '2026',
    summary:
      'A Flutter app that lets people sign in with their Smart Meter Texas account and read their electricity usage, including daily history charts.',
    tech: ['Flutter', 'Dart', 'BLoC', 'go_router', 'fl_chart', 'Node.js', 'Express'],
    contribution:
      'Built the Flutter client and its integration with the Express backend, from login and session persistence to usage and history screens.',
    image: '/projects/electrictoday-icon.png',
    imageAlt: 'Electric Today app icon: a white lightning bolt on a blue-to-green gradient',
    live: undefined,
    github: [
      { label: 'Mobile app', url: 'https://github.com/hailolaa/Smart-Meter-Texas' },
      { label: 'Server', url: 'https://github.com/hailolaa/ElectricToday-Server' },
    ],
    caseStudy: {
      intro:
        'Electric Today is a mobile client for Smart Meter Texas usage data, paired with its own backend so the app never has to talk to the meter portal directly.',
      problem:
        'Smart Meter Texas exposes usage data through its own portal and APIs, which is awkward to consume from a phone. The app needed a friendlier mobile experience and a server that handles sessions, errors and rate limits on its behalf.',
      overview: [
        'Sign in with SMT credentials; the app stores the returned session id on the device.',
        'A home view reads current energy usage from the backend.',
        'A history view requests a daily usage range and renders it as charts.',
        'The release checklist in the repository documents the Play Store readiness steps.',
      ],
      role: [
        'Flutter application: screens, navigation, state management and chart presentation.',
        'Integration layer between the app and the backend API.',
        'Backend and API contract, documented in the server repository.',
      ],
      architecture: [
        {
          title: 'Client',
          body: 'Flutter with flutter_bloc for state, go_router for navigation, fl_chart for visualisation, http for requests and shared_preferences for the persisted session. The code is split into core, features and screens, and the repo carries its own BLoC guidelines.',
        },
        {
          title: 'Configuration',
          body: 'The backend URL and an optional API key are compile-time defines (SMT_BACKEND_BASE_URL, SMT_BACKEND_API_KEY), so environments are switched at build time with no secrets stored in the source.',
        },
        {
          title: 'Server',
          body: 'See the ElectricToday-Server case study: an Express service that wraps the SMT integration behind a versioned, enveloped REST contract.',
        },
      ],
      decisions: [
        {
          title: 'A backend between app and provider',
          body: 'Routing everything through an owned API keeps provider quirks, session handling and rate limiting out of the mobile client.',
        },
        {
          title: 'BLoC with written guidelines',
          body: 'State handling follows a documented BLoC convention so new features are written the same way as existing ones.',
        },
        {
          title: 'Build-time configuration',
          body: 'dart-define values keep environment details out of the app code and out of version control.',
        },
      ],
      challenges: [
        {
          challenge: 'Keeping the user signed in across launches.',
          solution: 'The login call persists the session id locally and later requests reuse it.',
        },
        {
          challenge: 'Turning a long range of daily readings into something readable on a phone.',
          solution: 'The history endpoint returns a daily range that the app renders with fl_chart.',
        },
      ],
    },
  },
  {
    slug: 'qirb-garage',
    tagline: 'Find a garage. Book it. Fix it.',
    role: 'Mobile + web',
    gallery: [
      { src: '/projects/qirb-garage.webp', alt: 'A busy workshop full of classic cars' },
      { src: '/projects/qirb-site.webp', alt: 'Qirb Garage web home page headed Locate your expert hub' },
      { src: '/projects/qirb-classics.webp', alt: 'Rows of classic cars in a dim garage' },
      { src: '/projects/qirb-workshop.webp', alt: 'A car raised on a lift in a modern workshop' },
    ],
    index: '02',
    name: 'Qirb Garage',
    category: 'Mobile & web platform',
    year: '2026',
    summary:
      'A multi-role garage service platform for discovering garages, booking services, requesting spare parts and reading repair manuals.',
    tech: ['Flutter', 'Dart', 'BLoC', 'React', 'Node.js', 'Express'],
    contribution:
      'Worked across the Flutter app and the React and Express web platform of the Yanol Tech Solution project.',
    image: '/projects/qirb-garage.webp',
    imageAlt: 'A busy workshop full of classic cars',
    github: [
      { label: 'Mobile app', url: 'https://github.com/Yanol-TEch-Solution/qirb_garage' },
      { label: 'Web platform', url: 'https://github.com/Yanol-TEch-Solution/Qirb-Garage-Web' },
    ],
    caseStudy: {
      intro:
        'Qirb Garage connects vehicle owners, garages and parts sellers in one platform, with a Flutter mobile app and a React web application backed by a Node.js and Express API.',
      problem:
        'Finding a trustworthy garage, checking what it offers and when it is open, and sourcing the right part usually happens across phone calls and messages. Qirb Garage puts those steps in one place for each kind of user.',
      overview: [
        'Garage discovery with services, ratings and availability.',
        'Booking and request flows between vehicle owners and garages.',
        'Spare parts listings and part requests.',
        'A manuals library with categories.',
        'Role-based areas, including garage owners, staff and administrators.',
      ],
      role: [
        'Flutter app features in the authentication, garages, manuals, profile and spare parts modules.',
        'React frontend work on the web platform.',
        'Node.js and Express endpoints and the wiring between them.',
      ],
      architecture: [
        {
          title: 'Mobile',
          body: 'Flutter organised as core plus feature folders (authentication, garages, manuals, profile, spare_parts), with BLoC for state, get_it for dependency injection, dio for networking and go_router for navigation.',
        },
        {
          title: 'Web',
          body: 'A React and Vite frontend with context providers and a services layer, served through nginx in a Docker setup.',
        },
        {
          title: 'API',
          body: 'An Express backend with route groups per domain: auth, garages, bookings, spare parts, manuals, reviews, messaging, notifications, and admin, garage-owner and staff areas.',
        },
      ],
      decisions: [
        {
          title: 'Feature-first mobile structure',
          body: 'Each feature owns its data, domain and presentation code, which keeps a growing app navigable.',
        },
        {
          title: 'Routes split by role and domain',
          body: 'Separate route modules for owners, staff and admins make access rules easy to reason about.',
        },
        {
          title: 'Containerised web stack',
          body: 'Dockerfiles and a compose file make the web platform reproducible.',
        },
      ],
      challenges: [
        {
          challenge: 'Serving several user types from one product.',
          solution: 'Role-specific routes on the API and role-specific areas in the clients.',
        },
        {
          challenge: 'Keeping conversations current between users.',
          solution: 'The latest work in the web repository adds a messaging system with notification context and automatic status updates.',
        },
      ],
    },
  },
  {
    slug: 'matinsun',
    tagline: 'Ethiopian farm products, in thirteen languages.',
    role: 'Frontend',
    gallery: [
      { src: '/projects/matinsun-farm.webp', alt: 'Terraced farmland in the highlands at sunset' },
      { src: '/projects/matinsun-site.webp', alt: 'Matinsun home page headed Empowering Agriculture' },
      { src: '/projects/matinsun-coffee.webp', alt: 'A coffee plant in flower' },
      { src: '/projects/matinsun-plant.webp', alt: 'Aerial view of a food processing plant' },
      { src: '/projects/matinsun-berbere.webp', alt: 'Berbere spice blend package label' },
      { src: '/projects/matinsun-shiro.webp', alt: 'Shiro chickpea flour package label' },
    ],
    index: '03',
    name: 'Matinsun',
    category: 'Agriculture website',
    year: '2026',
    summary:
      'A multilingual React website that presents an agriculture business: its products, production, team and business areas.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'i18next', 'Zustand'],
    contribution:
      'Frontend development and product presentation: page structure, responsive layouts, motion and localisation.',
    image: '/projects/matinsun-farm.webp',
    imageAlt: 'Terraced green farmland in the highlands at sunset',
    live: 'https://matinsun.vercel.app/',
    github: [{ label: 'Source', url: 'https://github.com/Yanol-TEch-Solution/matinsun' }],
    caseStudy: {
      intro:
        'Matinsun is a company website for an agriculture business, designed to present its products and production clearly to visitors from different countries.',
      problem:
        'A business that sells and exports agricultural products needs a site that explains what it does, shows its range and is readable in the languages its audience uses.',
      overview: [
        'Home, About, Business Areas, Products, Production, Team and Contact pages.',
        'Interface text available in thirteen locale files, including Amharic, Oromo, Tigrinya and Somali.',
        'A chat assistant component and a contact flow.',
        'Live on Vercel.',
      ],
      role: [
        'Built the React pages and shared layout components.',
        'Set up localisation with i18next and a language detector.',
        'Added motion with Framer Motion and responsive layouts.',
      ],
      architecture: [
        {
          title: 'Frontend',
          body: 'React 19 with Vite, React Router for pages, Tailwind CSS 4 for styling and Zustand for small pieces of shared state.',
        },
        {
          title: 'Localisation',
          body: 'i18next with browser language detection and one JSON file per language.',
        },
        {
          title: 'Integrations',
          body: 'EmailJS for the contact form and the Google Generative AI SDK behind the chat component.',
        },
      ],
      decisions: [
        {
          title: 'Locale files over hard-coded copy',
          body: 'Putting all text in locale files lets new languages be added without touching components.',
        },
        {
          title: 'No custom backend',
          body: 'Contact and chat use hosted services, so the site deploys as static assets.',
        },
      ],
      challenges: [
        {
          challenge: 'Supporting many languages, including non-Latin scripts, in one layout.',
          solution: 'Components read every string from i18next and layouts are built to tolerate varying text length.',
        },
      ],
    },
  },
  {
    slug: 'campus-lost-and-found',
    tagline: 'Lost it? Someone found it.',
    role: 'Team project',
    gallery: [],
    index: '04',
    name: 'Campus Lost and Found',
    category: 'Web application',
    year: '2025',
    summary:
      'A management system where university students report lost items and look for found ones on campus.',
    tech: ['TypeScript'],
    contribution:
      'Team member on a university web development course project: application development and problem-solving.',
    glyph: 'L&F',
    github: [
      {
        label: 'Source',
        url: 'https://github.com/hailolaa/Campus_Lost_and_Found_Management_System_2024_25',
      },
    ],
    caseStudy: {
      intro:
        'A team project from a web development course at university: a place for students to report what they have lost and find what others have found.',
      problem:
        'Lost items on a campus are usually posted in group chats and on notice boards, where they are hard to search and easy to miss.',
      overview: [
        'Students report lost items.',
        'Students browse items that have been found.',
        'The repository is written in TypeScript.',
      ],
      role: ['Contributed to application development as part of a student team.'],
      architecture: [
        {
          title: 'Stack',
          body: 'GitHub identifies the repository language as TypeScript. This case study will be expanded with architecture details from the repository.',
        },
      ],
      decisions: [
        {
          title: 'A shared catalogue',
          body: 'One searchable list for reports replaces scattered posts.',
        },
      ],
      challenges: [
        {
          challenge: 'Coordinating a student team on a course deadline.',
          solution: 'Working through a shared GitHub repository.',
        },
      ],
    },
  },
  {
    slug: 'electrictoday-server',
    tagline: 'The guarded engine behind the app.',
    role: 'Backend',
    gallery: [],
    index: '05',
    name: 'ElectricToday-Server',
    category: 'Backend service',
    year: '2026',
    summary:
      'The Express and SQLite backend behind Electric Today: authentication, permissions, rate limiting and a documented API contract.',
    tech: ['Node.js', 'Express 5', 'SQLite', 'JWT', 'Jest'],
    contribution:
      'Designed and built the service: modular architecture, auth and permissions, request validation, error handling and deployment config.',
    glyph: '{ api }',
    github: [{ label: 'Source', url: 'https://github.com/hailolaa/ElectricToday-Server' }],
    caseStudy: {
      intro:
        'ElectricToday-Server is the API that the Electric Today app talks to. It sits in front of Smart Meter Texas and gives the app a stable, documented interface.',
      problem:
        'The mobile app needed one dependable API that handles provider sessions, validates input, protects itself from abuse and returns errors the client can act on.',
      overview: [
        'Versioned REST contract in docs/api-contract-v1.md, used as the source of truth for the Flutter client.',
        'A consistent response envelope for success and error, with named error codes such as SMT_SESSION_EXPIRED and SMT_RATE_LIMIT.',
        'Operations for login, session status, usage, usage history and logout, plus users, providers and notifications.',
        'A Postman collection and a release checklist.',
      ],
      role: [
        'Structured the codebase into routes, controllers, services, models and middleware.',
        'Implemented authentication, authorisation and validation.',
        'Wrote the API contract and tests.',
      ],
      architecture: [
        {
          title: 'Layers',
          body: 'Routes map to controllers, controllers call services, and models talk to SQLite through better-sqlite3. Cross-cutting rules live in middleware.',
        },
        {
          title: 'Security',
          body: 'JWT authentication, bcrypt password hashing, API key middleware, admin and per-permission guards, and rate limiting, including a dedicated limiter for on-demand reads from the provider.',
        },
        {
          title: 'Reliability',
          body: 'Session store and auto-relogin middleware, request validation, and Jest with Supertest for tests.',
        },
        {
          title: 'Deployment',
          body: 'An nginx config and a PM2 ecosystem file are included, with documented environment variables.',
        },
      ],
      decisions: [
        {
          title: 'One response envelope',
          body: 'Every response carries success, operation, provider and meta, so the client handles all outcomes the same way.',
        },
        {
          title: 'Permissions as middleware',
          body: 'requireAdmin and requirePermission keep authorisation rules declarative and next to the routes they protect.',
        },
        {
          title: 'SQLite for storage',
          body: 'A single-file database keeps the service simple to run and deploy.',
        },
      ],
      challenges: [
        {
          challenge: 'Provider sessions expire mid-use.',
          solution: 'Auto-relogin middleware and a session store let requests recover, and clear error codes tell the client when a user must sign in again.',
        },
        {
          challenge: 'Protecting a rate-limited upstream.',
          solution: 'A dedicated limiter service guards on-demand reads so one user cannot exhaust the provider allowance.',
        },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
