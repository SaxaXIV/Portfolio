export const RARITY_CONFIG = {
  STANDARD: {
    label: 'STANDARD',
    borderClass: 'border-black/15',
    badgeClass: 'border-black/20 bg-[#F4F3EF] text-[#333333]',
    accentColor: '#333333',
    glowClass: '',
  },
  RARE: {
    label: 'RARE',
    borderClass: 'border-[#2B5164]/45',
    badgeClass: 'border-[#2B5164]/40 bg-[#EFEEEB] text-[#2B5164]',
    accentColor: '#2B5164',
    glowClass: 'shadow-[0_14px_34px_rgba(43,81,100,0.09)]',
  },
  EPIC: {
    label: 'EPIC',
    borderClass: 'border-[#C99A00]/75',
    badgeClass: 'border-[#C99A00] bg-[#FFF8DC] text-[#7D5E00]',
    accentColor: '#C99A00',
    glowClass: 'shadow-[0_16px_38px_rgba(201,154,0,0.14)]',
  },
  LEGENDARY: {
    label: 'LEGENDARY',
    borderClass: 'border-[#F5C400]',
    badgeClass: 'border-[#F5C400] bg-[#F5C400] text-[#030303]',
    accentColor: '#F5C400',
    glowClass: 'shadow-[0_0_40px_rgba(245,196,0,0.28)]',
  },
};

export const DISCIPLINE_FILTERS = [
  'All',
  'Web Development',
  'Design',
  'Animation',
  'Quality Assurance',
];

export const EXPERIENCE_CARDS = [
  {
    id: 1,
    number: '01',
    slug: 'the-developer',
    category: 'Profile',
    tabLabel: '(PROFILE)',
    title: 'The Developer',
    serifAccent: 'Identity',
    shortDescription:
      'Information Systems student uniting software quality assurance, full-stack web development, UI/UX, and animation.',
    rarity: 'STANDARD',
    disciplines: ['Web Development', 'Design', 'Quality Assurance'],
    mediaKey: 'profile1.jpg',
    mediaPosition: 'object-top',
    cardAccent: '#D8B45A',
    detail: {
      name: 'Joshua Kyle C. Dimayuga',
      summary:
        'Information Systems student with hands-on software quality assurance experience and a foundation in frontend and backend web development, database management, UI/UX design, and animation. Experienced in functional testing, defect reporting, and API response validation. Brings strong communication, adaptability, leadership, and attention to detail from technical and service environments.',
      competencies: [
        {
          title: 'Problem Solving',
          description: 'Efficient in debugging and SQL database management.',
        },
        {
          title: 'Adaptability',
          description: 'Transitioning from creative arts into technical IT roles.',
        },
        {
          title: 'Collaboration',
          description: 'Experienced in multidisciplinary studio and retail teams.',
        },
        {
          title: 'UI/UX Design',
          description: 'Localized UX research and user-centered interfaces.',
        },
      ],
      personalLabels: ['Coffee Master', "Dean's Lister", 'Musician', 'RPG Gamer'],
      coreStrengths: [
        'Leadership',
        'Communication',
        'Teamwork',
        'Adaptability',
        'Flexibility',
        'Working Under Pressure',
      ],
    },
  },
  {
    id: 2,
    number: '02',
    slug: 'the-scholar',
    category: 'Education and Honors',
    tabLabel: '(EDUCATION)',
    title: 'The Scholar',
    serifAccent: 'Honors',
    shortDescription:
      'BS Information Systems at De La Salle-College of Saint Benilde with consecutive Dean’s List distinction.',
    rarity: 'EPIC',
    disciplines: ['Web Development', 'Animation'],
    mediaKey: null,
    detail: {
      primaryEducation: {
        institution: 'De La Salle-College of Saint Benilde',
        degree: 'Bachelor of Science in Information Systems',
        years: '2018–Present | Expected Graduation: February 2027',
        achievements: [
          "Consistent Dean's Lister for three consecutive semesters",
          'GPA 3.700 — 1st Semester, 2024–2025',
          'GPA 3.470 — 3rd Semester, 2023–2024',
          'GPA 3.416 — 2nd Semester, 2024–2025',
        ],
        gpaRecords: [
          { term: '1st Semester, 2024–2025', gpa: '3.700', status: "Dean's List" },
          { term: '2nd Semester, 2024–2025', gpa: '3.416', status: "Dean's List" },
          { term: '3rd Semester, 2023–2024', gpa: '3.470', status: "Dean's List" },
        ],
      },
      highSchool: {
        institution: 'Tabernacle of Faith Christian Academy',
        program: 'Secondary Education',
        years: '2009–2013',
      },
      secondaryEducation: {
        institution: 'Toon City Academy',
        program: 'Basic Animation Workshop',
        years: '2013–2014',
        note: 'Foundational training in traditional animation timing, line discipline, and studio production standards.',
      },
    },
  },
  {
    id: 3,
    number: '03',
    slug: 'the-tech-arsenal',
    category: 'Technical Skills',
    tabLabel: '(ARSENAL)',
    title: 'The Tech Arsenal',
    serifAccent: 'Loadout',
    shortDescription:
      'An organized technical inventory spanning software QA, frontend frameworks, backend APIs, cloud databases, and animation craft.',
    rarity: 'RARE',
    disciplines: ['Web Development', 'Design', 'Animation', 'Quality Assurance'],
    mediaKey: null,
    detail: {
      intro:
        'A structured inventory of technologies, QA practices, and creative disciplines applied across academic builds, internships, and production environments.',
      categories: [
        {
          id: 'qa',
          name: 'Quality Assurance',
          slot: 'SLOT 01 // TESTING',
          items: [
            'Manual Testing',
            'Functional Testing',
            'Regression Testing',
            'Smoke & Sanity Testing',
            'Exploratory Testing',
            'Defect Reporting',
          ],
        },
        {
          id: 'qa-tools',
          name: 'QA Tools',
          slot: 'SLOT 02 // DIAGNOSTICS',
          items: [
            'TestRail',
            'Jira',
            'Google Chrome',
            'Chrome DevTools',
            'Network Inspection',
            'JSON Validation',
          ],
        },
        {
          id: 'frontend',
          name: 'Frontend',
          slot: 'SLOT 03 // INTERFACE',
          items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS', 'Bootstrap'],
        },
        {
          id: 'backend',
          name: 'Backend',
          slot: 'SLOT 04 // SERVICES',
          items: ['Node.js', 'Express.js', 'Django', 'REST APIs'],
        },
        {
          id: 'database',
          name: 'Database & Cloud',
          slot: 'SLOT 05 // DATA LAYER',
          items: ['SQL', 'Supabase', 'Firebase'],
        },
        {
          id: 'deployment',
          name: 'Deployment',
          slot: 'SLOT 06 // DELIVERY',
          items: ['Netlify', 'Vercel'],
        },
        {
          id: 'design',
          name: 'Design & Creative',
          slot: 'SLOT 07 // CRAFT',
          items: ['UI/UX Design', 'Traditional Animation', 'Digital Animation'],
        },
        {
          id: 'programming',
          name: 'Programming',
          slot: 'SLOT 08 // LANGUAGE',
          items: ['C#'],
        },
      ],
    },
  },
  {
    id: 4,
    number: '04',
    slug: 'coffee-master',
    category: 'Professional Experience',
    tabLabel: '(EXPERIENCE)',
    title: 'Coffee Master',
    serifAccent: 'Leadership',
    shortDescription:
      'Six years at Rustan Coffee Corporation (Starbucks Coffee Philippines) delivering quality standards, operations, and barista training.',
    rarity: 'RARE',
    disciplines: ['Design'],
    mediaKey: 'starbucks.jpg',
    mediaPosition: 'object-top',
    cardAccent: '#C89B54',
    detail: {
      company: 'Rustan Coffee Corporation (Starbucks Coffee Philippines)',
      role: 'Coffee Master / Barista Trainer',
      years: '2020–2026',
      achievements: [
        'Earned Coffee Master certification, demonstrating advanced product knowledge and leadership.',
        'Managed high-volume transactions and inventory while maintaining strict quality standards.',
        'Resolved customer concerns, supported workflow efficiency, and trained team members in service standards.',
      ],
      transferableSkills: [
        'Customer Experience',
        'Quality Standards',
        'Team Collaboration',
        'Time Management',
        'Leadership',
        'Problem Solving',
      ],
      techTranslations: [
        {
          skill: 'Peak-Hour Triage & Conflict Resolution',
          application:
            'Maps directly to calm incident triage, clear bug reproduction under pressure, and constructive cross-team communication between developers and stakeholders.',
        },
        {
          skill: 'Strict Beverage & Inventory Standards',
          application:
            'Reinforces QA mindset: repeatable verification against documented specifications, edge-case vigilance, and zero-shortcut execution.',
        },
        {
          skill: 'Coffee Master Product Leadership',
          application:
            'Translates to mentoring teammates, translating technical complexity into clear user-facing language, and owning end-to-end delivery quality.',
        },
      ],
    },
  },
  {
    id: 5,
    number: '05',
    slug: 'the-animator',
    category: 'Professional Animation and Media',
    tabLabel: '(MEDIA)',
    title: 'The Animator',
    serifAccent: 'Production',
    shortDescription:
      'Contributed animation craftsmanship to international TV series and national commercial campaigns.',
    rarity: 'RARE',
    disciplines: ['Animation'],
    mediaKey: null,
    detail: {
      role: 'Animator / Technical Artist',
      years: '2014–2016',
      description:
        'Contributed animation craft and commercial production assets while meeting demanding international studio deadlines.',
      attributionNote:
        'Contributed as an Animator / Technical Artist within larger studio production pipelines; full series and commercial productions belong to their respective studios and rights holders.',
      tvShows: [
        {
          title: 'Star vs. the Forces of Evil',
          format: 'International TV Series',
          medium: 'Digital / Studio Pipeline',
        },
        {
          title: 'Tom and Jerry — Traditional Animation',
          format: 'International TV Series',
          medium: 'Traditional Animation',
        },
        {
          title: 'Kronk',
          format: 'Animated Production',
          medium: 'Studio Production',
        },
      ],
      commercials: [
        {
          title: 'Bear Brand — Generation',
          format: 'TV Commercial',
          medium: 'Commercial Animation',
        },
        {
          title: 'Tang Fruit Teaz',
          format: 'TV Commercial',
          medium: 'Commercial Animation',
        },
        {
          title: 'Hi-Smart Multivitamins',
          format: 'TV Commercial',
          medium: 'Commercial Animation',
        },
      ],
      techTranslations: [
        {
          skill: 'Frame-Accurate Visual Scrutiny',
          application:
            'Trains the eye to catch subtle layout regressions, broken alignments, and state inconsistencies during UI/UX review and manual QA.',
        },
        {
          skill: 'International Studio Pipeline Discipline',
          application:
            'Proves reliability with versioned handoffs, strict production specifications, and hitting sprint or broadcast deadlines consistently.',
        },
        {
          skill: 'Motion Timing & Visual Storytelling',
          application:
            'Informs purposeful UI micro-interactions, pacing, and intuitive user flows that communicate system state clearly.',
        },
      ],
    },
  },
  {
    id: 6,
    number: '06',
    slug: 'the-qa-tester',
    category: 'Internship',
    tabLabel: '(QA OPS)',
    title: 'The QA Tester',
    serifAccent: 'Verification',
    shortDescription:
      'Quality Assurance Intern at Techedify verifying SparkEd across manual, regression, smoke, sanity, and exploratory testing.',
    rarity: 'RARE',
    disciplines: ['Quality Assurance'],
    mediaKey: null,
    detail: {
      company: 'Techedify',
      role: 'Quality Assurance Intern',
      years: '2026',
      applicationUnderTest: 'SparkEd',
      confidentialityNote:
        'Public portfolio summary only — confidential company documentation, internal credentials, student records, private environments, and proprietary screenshots are excluded.',
      workflow: [
        'Requirements',
        'Test Execution',
        'Expected vs. Actual Results',
        'Defect Reporting',
        'Retesting',
        'Validation',
      ],
      testingCategories: [
        {
          id: 'manual',
          title: 'Manual Testing',
          statusTag: 'EXECUTION',
          bullets: [
            'Executed functional test cases on SparkEd.',
            'Tested administrator and student features using different user accounts.',
            'Verified application behavior against documented expected results.',
            'Recorded Passed, Failed, or Blocked results based on observed behavior.',
          ],
        },
        {
          id: 'regression',
          title: 'Regression Testing',
          statusTag: 'STABILITY',
          bullets: ['Retesting fixes and verifying configuration stability.'],
        },
        {
          id: 'smoke',
          title: 'Smoke Testing',
          statusTag: 'HEALTH',
          bullets: ['Checking core page availability and navigation health.'],
        },
        {
          id: 'documentation',
          title: 'Test Creation and Documentation',
          statusTag: 'TRACEABILITY',
          bullets: ['TestRail execution and defect reporting.'],
        },
        {
          id: 'sanity',
          title: 'Sanity Testing',
          statusTag: 'TARGETED',
          bullets: ['Targeted post-change verification.'],
        },
        {
          id: 'exploratory',
          title: 'Exploratory Testing',
          statusTag: 'DIAGNOSTICS',
          bullets: ['Deep investigation and Chrome DevTools API checks.'],
        },
      ],
    },
  },
  {
    id: 7,
    number: '07',
    slug: 'the-testing-arsenal',
    category: 'QA Tools and Technologies',
    tabLabel: '(TOOLKIT)',
    title: 'The Testing Arsenal',
    serifAccent: 'Telemetry',
    shortDescription:
      'Structured defect tracking, test case execution, and browser-level network diagnostics used during SparkEd QA.',
    rarity: 'RARE',
    disciplines: ['Quality Assurance'],
    mediaKey: null,
    detail: {
      tools: [
        {
          id: 'testrail',
          name: 'TestRail',
          category: 'Test Case Management',
          capabilities: [
            'Test case execution',
            'Test result documentation',
            'Expected versus actual result comparison',
          ],
        },
        {
          id: 'jira',
          name: 'Jira',
          category: 'Defect & Issue Tracking',
          capabilities: [
            'Bug reporting',
            'Bug subtask documentation',
            'Reproduction steps',
            'Retest findings',
          ],
        },
        {
          id: 'chrome',
          name: 'Google Chrome',
          category: 'Cross-Session Browser Verification',
          capabilities: [
            'Browser-based application testing',
            'Normal and Incognito testing sessions',
          ],
        },
        {
          id: 'devtools',
          name: 'Chrome Developer Tools',
          category: 'API & Payload Inspection',
          capabilities: [
            'Network request inspection',
            'API response examination',
            'JSON response validation',
          ],
        },
        {
          id: 'sparked',
          name: 'SparkEd',
          category: 'Application Under Test',
          capabilities: [
            'Application under test',
            'Administrator and learner feature validation',
          ],
        },
      ],
    },
  },
  {
    id: 8,
    number: '08',
    slug: 'bitebalance',
    category: 'Featured Project',
    tabLabel: '(PROJECT)',
    title: 'BiteBalance',
    serifAccent: 'Capstone',
    shortDescription:
      'A culturally-aware nutrition tracking application with real-time data sync built with React, Node.js, and Supabase.',
    rarity: 'EPIC',
    disciplines: ['Web Development', 'Design'],
    mediaKey: 'bitebalance-desktop.png',
    mediaPosition: 'object-center',
    cardAccent: '#F5C400',
    detail: {
      project: 'BiteBalance — Filipino Nutrition Tracker',
      type: 'Capstone Project',
      liveUrl: 'https://bitebalancever17.netlify.app',
      summary:
        'A culturally-aware Filipino nutrition tracking web application calibrated with FNRI Philippine food standards, Gemini-powered cultural meal analysis, and personalized calorie targets — built with a responsive React frontend, Node.js services, and Supabase.',
      stack: ['React', 'Node.js', 'Supabase', 'Netlify'],
      screenshots: [
        {
          file: 'bitebalance-desktop.png',
          title: 'Login Portal & Filipino Culinary Hero',
          caption:
            'Desktop split-screen entry pairing scrimmed Filipino culinary imagery and FNRI/Gemini value propositions with a clean Login Portal.',
        },
        {
          file: 'bitebalance-register.png',
          title: '3-Step Onboarding Wizard',
          caption:
            'Guided Account Creation (Step 1 of 3) with top progress indicator, paired form fields, and culturally localized Filipino examples.',
        },
      ],
      sections: [
        {
          heading: 'Project Overview',
          body: 'BiteBalance is a Capstone Project built for the Filipino lifestyle. It pairs a responsive React interface with Node.js service logic and Supabase real-time data synchronization, calibrated against FNRI Philippine food standards with Gemini-assisted cultural meal analysis and personalized calorie targets.',
        },
        {
          heading: 'Problem Statement',
          body: 'Mainstream nutrition trackers center on Western dishes and generic serving databases, making everyday Filipino meals inaccurate to log and creating friction for local users trying to build sustainable dietary habits.',
        },
        {
          heading: 'Proposed Solution',
          body: 'Deliver a localized nutrition tracking hub calibrated to FNRI Philippine food standards, augmented with Gemini cultural meal insights, a guided 3-step onboarding flow, and real-time Supabase synchronization.',
        },
        {
          heading: 'My Contributions',
          body: 'Engineered the responsive React frontend—including the split-screen authentication portal, 3-step account creation wizard, password visibility controls, and localized Filipino UI copy—integrated Supabase backend services, contributed to Node.js service logic, and deployed the live production build on Netlify.',
        },
        {
          heading: 'User Interface',
          body: 'Desktop uses a balanced 50/50 split pairing dark-scrimmed Filipino food photography and feature callouts against a high-contrast white form panel; mobile collapses cleanly to a single-column portal with clear field labels, validation cues, and accessible contrast.',
        },
        {
          heading: 'Challenges and Lessons Learned',
          body: 'Balancing comprehensive onboarding fields without overwhelming mobile screens (solved via a 3-step progress wizard), aligning local dish tracking with FNRI standards, and designing resilient frontend error handling around external database and verification flows.',
        },
      ],
      noteOnLinks:
        'Verified capstone live deployment is linked above (bitebalancever17.netlify.app).',
    },
  },
  {
    id: 9,
    number: '09',
    slug: 'saxa-xiv-portfolio',
    category: 'Web Design and Development',
    tabLabel: '(CASE STUDY)',
    title: 'SAXA XIV Portfolio',
    serifAccent: 'Architecture',
    shortDescription:
      'This collectible-card portfolio engineered from the ground up with React, Vite, Tailwind CSS, GSAP, and accessible UX.',
    rarity: 'EPIC',
    disciplines: ['Web Development', 'Design'],
    mediaKey: null,
    detail: {
      project: 'SAXA XIV — The Experience Collection',
      liveUrl: 'https://kyledimayugav2.netlify.app',
      ojtUrl: 'https://kyledimayuga.netlify.app',
      summary:
        'Personal portfolio pairing Swiss editorial typography, scroll-triggered theme transitions, and Lenis motion with an interactive 14-card collectible archive — evolving from the earlier OJT Web Design Project (responsive website with animations and SEO optimization using HTML5, CSS3, JavaScript, and UI/UX design).',
      technologies: [
        'React',
        'Vite',
        'Tailwind CSS',
        'GSAP',
        'Lenis',
        'JavaScript ES6+',
        'HTML5',
        'CSS3',
        'Lucide Icons',
        'UI/UX Design',
      ],
      caseStudySections: [
        {
          title: 'Design Inspiration',
          content:
            'Combines Swiss editorial grid clarity, dynamic scroll-driven paper themes, and kinetic character typography with tactile trading-card pack ripping and collector progression.',
        },
        {
          title: 'Visual Identity',
          content:
            'Built around the SAXA XIV brand (14 numbered cards representing XIV), crisp 1px architectural hairline grids, layered photography reveals, and selective metallic gold reserved for collectible rarities.',
        },
        {
          title: 'Typography & Color System',
          content:
            'Pairs Instrument Serif (upright and italic Editorial display), DM Sans (neo-grotesque body), and IBM Plex Mono (technical indices) across paper white (#FFFFFF), stone slate (#EFEEEB / #2B5164), warm cream crimson (#F2EBDE / #90211D), and collector gold (#C99A00 / #F5C400).',
        },
        {
          title: 'Interaction Design',
          content:
            'Outside inline slide-to-rip sealed booster packs, inertial rAF 3D tilt, dynamic holographic light reflections, FLIP shared-element expansion, character-swap navigation links, and an optional Web Audio feedback toggle.',
        },
        {
          title: 'Responsive Layout',
          content:
            '8-column Swiss architectural grid and asymmetric 2-column project showcase on desktop, adapting cleanly to a mobile bottom glass navigation bar and single-column compositions down to 375px viewports.',
        },
        {
          title: 'Development Approach',
          content:
            'Modular separation across profile data, 14 card schemas, auto-discovered local assets, React Context localStorage persistence, hash-synced detail routes with browser back-button support, and Lenis + GSAP ScrollTrigger cleanup.',
        },
        {
          title: 'Accessibility Considerations',
          content:
            'Semantic landmarks, visible focus rings, keyboard-accessible tear sliders, focus trapping in dialogs, Escape-to-close, high-contrast typography, and full prefers-reduced-motion support.',
        },
      ],
    },
  },
  {
    id: 10,
    number: '10',
    slug: 'beyond-the-frames',
    category: 'Animation Projects',
    tabLabel: '(MOTION)',
    title: 'Beyond the Frames',
    serifAccent: 'Storycraft',
    shortDescription:
      'How traditional and digital animation production sharpens UI timing, motion curves, and visual storytelling.',
    rarity: 'RARE',
    disciplines: ['Animation', 'Design'],
    mediaKey: null,
    detail: {
      categories: ['Traditional Animation', 'Digital Animation', 'International Production'],
      craftEssay:
        'Years of working within frame-by-frame animation pipelines shape how I design digital interfaces today. Understanding anticipation, follow-through, spacing, and visual hierarchy turns static screens into clear, purposeful experiences—where every transition communicates state without distracting the user.',
      projects: [
        {
          title: 'Star vs. the Forces of Evil',
          category: 'International Production',
          medium: 'Digital Animation',
          summary:
            'Studio production work maintaining character consistency, clean linework, and broadcast-ready timing.',
        },
        {
          title: 'Tom and Jerry',
          category: 'Traditional Animation',
          medium: 'Traditional Animation',
          summary:
            'Classic slapstick timing and expressive silhouette clarity rooted in traditional frame discipline.',
        },
        {
          title: 'Kronk',
          category: 'International Production',
          medium: 'Digital Animation',
          summary:
            'Production pipeline execution balancing expressiveness with strict studio turn-around schedules.',
        },
        {
          title: 'Commercial Animation Projects',
          category: 'Digital Animation',
          medium: 'Commercial Spots',
          summary:
            'Bear Brand — Generation, Tang Fruit Teaz, and Hi-Smart Multivitamins: concise visual storytelling under tight broadcast runtimes.',
        },
      ],
    },
  },
  {
    id: 11,
    number: '11',
    slug: 'through-my-lens',
    category: 'Photography and Gallery',
    tabLabel: '(GALLERY)',
    title: 'Through My Lens',
    serifAccent: 'Frames',
    shortDescription:
      'A responsive masonry photography gallery with keyboard-navigable lightbox preserving natural proportions.',
    rarity: 'STANDARD',
    disciplines: ['Design'],
    mediaKey: 'architecture1.jpg',
    mediaPosition: 'object-center',
    cardAccent: '#E2C066',
    detail: {
      intro:
        'A curated photography gallery honoring natural tones, composition, and personal milestones without artificial replacements.',
      photos: [
        {
          id: 'starbucks',
          filename: 'starbucks.jpg',
          title: 'Coffee Master Portrait',
          caption: 'Starbucks Coffee Master portrait — craft, hospitality, and daily discipline.',
          aspect: 'aspect-[4/5]',
        },
        {
          id: 'architecture',
          filename: 'architecture1.jpg',
          title: 'Architectural Geometry',
          caption: 'Architectural photography — light, structural lines, and spatial rhythm.',
          aspect: 'aspect-[4/3]',
        },
        {
          id: 'profile',
          filename: 'profile1.jpg',
          title: 'Professional Portrait',
          caption: 'Joshua Kyle C. Dimayuga — developer, designer, and QA practitioner.',
          aspect: 'aspect-[3/4]',
        },
        {
          id: 'guitar-live',
          filename: 'guitar.jpg',
          title: 'Late-Night Guitar Session',
          caption: 'Self-taught guitarist exploring Japanese rock, anime openings, and worship arrangements.',
          aspect: 'aspect-square',
        },
        {
          id: 'gaming-shelf',
          filename: 'gaming.jpg',
          title: 'RPG & Model Kit Archive',
          caption: 'Personal collection of console RPGs, artbooks, and Tamiya/Gundam model kits.',
          aspect: 'aspect-[9/16]',
        },
      ],
    },
  },
  {
    id: 12,
    number: '12',
    slug: 'the-credentials',
    category: 'Résumé',
    tabLabel: '(RÉSUMÉ)',
    title: 'The Credentials',
    serifAccent: 'Dossier',
    shortDescription:
      'Verified academic honors, QA internship, Starbucks leadership, and downloadable PDF résumé.',
    rarity: 'RARE',
    disciplines: ['Web Development', 'Design', 'Quality Assurance'],
    mediaKey: 'resume-preview.png',
    mediaPosition: 'object-top',
    cardAccent: '#F5C400',
    detail: {
      name: 'Joshua Kyle C. Dimayuga',
      professionalTitle: 'Web Developer | UI/UX Designer | QA Tester',
      highlights: [
        'BS Information Systems — De La Salle-College of Saint Benilde (2018–Present · Expected Feb 2027)',
        "Dean's Lister — 3 consecutive semesters (GPA 3.416–3.700)",
        'Quality Assurance Intern — Techedify (2026 · SparkEd)',
        'Coffee Master / Barista Trainer — Rustan Coffee Corporation (Starbucks Coffee Philippines, 2020–2026)',
        'Animator / Technical Artist — Professional Animation & Media (2014–2016)',
        'Secondary Education — Tabernacle of Faith Christian Academy (2009–2013)',
      ],
    },
  },
  {
    id: 13,
    number: '13',
    slug: 'beyond-the-code',
    category: 'Hobbies and Interests',
    tabLabel: '(LORE)',
    title: 'Beyond the Code',
    serifAccent: 'Passions',
    shortDescription:
      'Four RPG-inspired personal subcards exploring music, tabletop/console RPGs, competitive sports, and storytelling.',
    rarity: 'STANDARD',
    disciplines: ['Design'],
    mediaKey: 'guitar.jpg',
    mediaPosition: 'object-center',
    cardAccent: '#D4A843',
    detail: {
      subcards: [
        {
          id: 'guitar',
          title: 'Guitar',
          slot: 'ITEM 01 // ACOUSTIC & ELECTRIC',
          imageFile: 'guitar.jpg',
          description:
            'Self-taught guitarist who loves Japanese music and explores different genres, from worship songs to anime opening themes.',
        },
        {
          id: 'gaming',
          title: 'Gaming',
          slot: 'ITEM 02 // RPG ARCHIVE',
          imageFile: 'gaming.jpg',
          description:
            'Avid RPG gamer with an extensive collection of games and model kits. Always ready for the next adventure.',
        },
        {
          id: 'sports',
          title: 'Sports',
          slot: 'ITEM 03 // ARENA',
          imageFile: 'sports.jpg',
          description:
            'Enjoys basketball and table tennis. Competitive at heart and a team player by nature.',
        },
        {
          id: 'anime-marvel',
          title: 'Anime and Marvel',
          slot: 'ITEM 04 // STORYTELLING',
          imageFile: 'anime-marvel.jpg',
          description:
            'Passionate about anime series and the Marvel Cinematic Universe.',
        },
      ],
    },
  },
  {
    id: 14,
    number: '14',
    slug: 'lets-connect',
    category: 'Contact',
    tabLabel: '(CONNECT)',
    title: "Let's Connect",
    serifAccent: 'Signal',
    shortDescription:
      'Direct contact channels, click-to-copy email, social links, and an accessible inquiry form.',
    rarity: 'STANDARD',
    disciplines: ['Web Development', 'Design', 'Quality Assurance'],
    mediaKey: null,
    detail: {
      headline: "Let's Build Something Meaningful.",
      description:
        "Whether you need a stunning website, creative design work, software quality assurance, or just want to say hello — I'd love to hear from you!",
    },
  },
];

export const GOLDEN_XIV_CARD = {
  number: 'XIV / XIV',
  rarity: 'LEGENDARY',
  title: 'THE GOLDEN XIV',
  subtitle: 'Experience Collection Completed',
  message: 'Every experience shapes who we become. Thank you for exploring mine.',
  owner: 'Joshua Kyle C. Dimayuga',
  editionLabel: 'COLLECTOR EDITION · SAXA XIV',
};
