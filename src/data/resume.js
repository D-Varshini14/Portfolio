/**
 * Portfolio Data Source of Truth
 * Grounded in Varshini D's resume and verified profile links.
 */
export const portfolioData = {
  profile: {
    name: 'Varshini D',
    monogram: 'VD',
    role: 'Software Developer',
    headline:
      'Architecting full-stack web systems, real-time workspaces, and evaluated ML pipelines.',
    intro:
      'MSc Software Systems student at PSG College of Arts & Science building production operational tools, low-latency MERN collaboration software, and data-driven Python classifiers.',
    statusBadge: 'Open to Software Engineering Roles & Internships',
    location: 'Coimbatore, India',
    educationLine: 'MSc Software Systems · PSG College of Arts & Science (2022–2027)',
    phone: '+91 9043421494',
    email: 'varshinii1407@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/varshinidellirajan/',
    githubUrl: 'https://github.com/D-Varshini14',
    githubUsername: 'D-Varshini14',
    pdfPath: '/Varshini_D_Resume.pdf',
    formEndpoint: 'https://formspree.io/f/xeakanoa',
    languages: ['Tamil', 'English'],
    softSkills: ['Observant', 'Proactive', 'Resourceful', 'Deadline-oriented'],
    proof: [
      { to: 98, suffix: '%', label: 'SVM accuracy' },
      { to: 20, suffix: '+', label: 'Sites shipped' },
      { to: 15, suffix: '', label: 'Field users' },
    ],
    engineeringFocus: [
      {
        title: 'Full-Stack Architecture',
        detail: 'Designing clean APIs, relational/document schemas, and responsive React & PHP interfaces.',
      },
      {
        title: 'Real-Time Synchronization',
        detail: 'Building event-driven Socket.IO rooms, presence channels, and live field telemetry.',
      },
      {
        title: 'Evaluated Machine Learning',
        detail: 'Benchmarking supervised models beyond accuracy using Precision, Recall, F1, and ROC-AUC.',
      },
    ],
  },

  projects: [
    {
      id: 'collabforge',
      index: '01',
      title: 'CollabForge',
      subtitle: 'Real-Time AI-Powered MERN Workspace',
      category: 'Full-Stack · Real-Time Systems',
      summary:
        'A unified collaborative coding platform enabling concurrent developers to edit code, communicate in live rooms, and query AI programming assistance without context switching.',
      problem:
        'Distributed coding sessions break flow when code editors, team chat, and AI assistance live in separate tools.',
      implementation:
        'Built a React + Express/Node workspace backed by MongoDB, using Socket.IO rooms for low-latency delta broadcasts, live chat, and integrated AI assistance.',
      outcome:
        'Low-latency multi-user synchronization with persistent room state and in-editor AI support in a single surface.',
      roleContributions: [
        'Architected the full-stack MERN application (React.js, Node.js, Express.js, MongoDB).',
        'Implemented Socket.IO room lifecycle, code:sync delta broadcasts, and real-time team chat.',
        'Integrated AI-assisted programming support directly inside the shared coding workflow.',
        'Managed iterative feature branches and version history with Git.',
      ],
      keyFunctionalities: [
        'Concurrent multi-user collaborative code workspace',
        'Event-driven Socket.IO room synchronization & chat',
        'Context-aware AI coding assistance',
        'MongoDB-persisted workspace and message state',
      ],
      architecture: [
        { id: 'ui', layer: 'Client', title: 'React Workspace', detail: 'Editor, room UI, chat & AI drawer' },
        { id: 'rt', layer: 'Realtime', title: 'Socket.IO Engine', detail: 'Room presence, code:sync deltas, chat' },
        { id: 'api', layer: 'API', title: 'Node & Express', detail: 'REST endpoints & AI proxy orchestration' },
        { id: 'db', layer: 'Storage', title: 'MongoDB', detail: 'Workspace snapshots & message logs' },
      ],
      tools: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JavaScript', 'Git'],
      previewType: 'collabforge',
      repoUrl: '',
      liveUrl: '',
    },
    {
      id: 'breast-cancer-ml',
      index: '02',
      title: 'Breast Cancer Classification',
      subtitle: 'Comparative Analysis of Supervised ML Algorithms',
      category: 'Applied Machine Learning · Research',
      summary:
        'A multi-model diagnostic benchmarking pipeline on the Wisconsin Breast Cancer Dataset, evaluating clinical trade-offs across Precision, Recall, F1-Score, ROC-AUC, and Confusion Matrices.',
      problem:
        'Single accuracy scores conceal false-negative risks and class-separation nuances critical in medical diagnostics.',
      implementation:
        'Cleaned and structured the Wisconsin dataset with Pandas & NumPy, trained multiple Scikit-learn classifiers, and plotted full diagnostic curves in Matplotlib.',
      outcome:
        'Achieved 98% classification accuracy with Support Vector Machine (SVM) and presented the findings as a research paper.',
      roleContributions: [
        'Preprocessed and normalized the Wisconsin Breast Cancer Dataset with Pandas and NumPy.',
        'Trained and benchmarked supervised classifiers including SVM, Random Forest, and Logistic Regression.',
        'Evaluated diagnostic reliability using Precision, Recall, F1-Score, ROC-AUC, and Confusion Matrices.',
        'Authored and presented a research paper on comparative classifier performance.',
      ],
      keyFunctionalities: [
        'End-to-end Scikit-learn training & cross-validation pipeline',
        '98% diagnostic classification accuracy led by SVM',
        'Comprehensive evaluation metrics beyond headline accuracy',
        'Matplotlib diagnostic visualizations & confusion matrices',
      ],
      architecture: [
        { id: 'data', layer: 'Input', title: 'Wisconsin Dataset', detail: 'Diagnostic cell-nuclei features' },
        { id: 'prep', layer: 'Pipeline', title: 'Pandas · NumPy', detail: 'Cleaning, scaling & train/test split' },
        { id: 'model', layer: 'Models', title: 'Scikit-learn', detail: 'SVM (98%), ensemble & linear baselines' },
        { id: 'eval', layer: 'Evaluation', title: 'Matplotlib Suite', detail: 'Precision, Recall, F1, ROC-AUC, CM' },
      ],
      tools: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
      previewType: 'ml',
      repoUrl: '',
      liveUrl: '',
    },
  ],

  experience: [
    {
      id: 'pegasos',
      role: 'Software Engineer Intern',
      company: 'Pegasos Information & Technology',
      duration: 'Aug 2025 – Feb 2026',
      summary:
        'Delivered two production business applications: an internal Lead Management System and a real-time Field Executive mobile app adopted by 10–15 field staff.',
      responsibilities: [
        'Built a Lead Management System to track leads, pipeline statuses, and deal values through a centralized admin dashboard.',
        'Developed a Field Executive mobile application supporting real-time status updates, attendance, and leave tracking for 10–15 active field staff.',
      ],
      technologies: ['Dart', 'Lead Pipeline', 'Mobile', 'Real-Time Sync'],
      highlight: { to: 15, suffix: '', label: 'Field staff live' },
      repoUrl: 'https://github.com/D-Varshini14/Pegasos_FeildManagement_App',
    },
    {
      id: 'ardhas',
      role: 'PHP Developer Intern',
      company: 'Ardhas Technology',
      duration: 'May 2025 – Aug 2025',
      summary:
        'Maintained and modernized a large international web estate — revamping 20+ embassy websites and resolving 50–100 production defects.',
      responsibilities: [
        'Revamped 20+ embassy websites — including Hong Kong, Vienna, Sydney, and Berlin — shipping new features and responsive UI enhancements.',
        'Diagnosed and resolved 50–100 system issues across the PHP/JS stack, measurably improving site reliability and performance.',
      ],
      technologies: ['PHP', 'JavaScript', 'HTML', 'CSS', 'Reliability'],
      highlight: { to: 20, suffix: '+', label: 'Embassy sites' },
    },
  ],

  skillGroups: [
    {
      id: 'frontend',
      title: 'Frontend & UI',
      items: [
        { name: 'React.js', icon: 'react', note: 'Component architecture & state' },
        { name: 'JavaScript (ES6+)', icon: 'javascript', note: 'Async flows & DOM systems' },
        { name: 'HTML5', icon: 'html', note: 'Semantic, accessible markup' },
        { name: 'CSS3', icon: 'css', note: 'Responsive layouts & motion' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend & Realtime',
      items: [
        { name: 'Node.js', icon: 'node', note: 'Event-driven server runtime' },
        { name: 'Express.js', icon: 'express', note: 'REST APIs & middleware' },
        { name: 'Socket.IO', icon: 'socket', note: 'Rooms, deltas & live sync' },
        { name: 'PHP', icon: 'php', note: 'Production web platforms' },
      ],
    },
    {
      id: 'data-ml',
      title: 'Databases & Applied ML',
      items: [
        { name: 'Python', icon: 'python', note: 'ML pipelines & scripting' },
        { name: 'Scikit-learn', icon: 'ml', note: 'Supervised classification' },
        { name: 'Pandas & NumPy', icon: 'data', note: 'Feature prep & vectors' },
        { name: 'Matplotlib', icon: 'chart', note: 'ROC-AUC & confusion plots' },
        { name: 'MongoDB', icon: 'mongodb', note: 'Document persistence' },
        { name: 'MySQL', icon: 'mysql', note: 'Relational schemas' },
      ],
    },
    {
      id: 'tooling',
      title: 'Tooling & Systems',
      items: [
        { name: 'Git', icon: 'git', note: 'Branching & release history' },
        { name: 'VS Code', icon: 'vscode', note: 'Primary IDE & debugging' },
        { name: 'Cloud & Distributed Systems', icon: 'cloud', note: 'NPTEL certified' },
        { name: 'Apache Spark & Hadoop', icon: 'spark', note: 'IBM Big Data certified' },
      ],
    },
  ],

  education: [
    {
      institution: 'PSG College of Arts & Science',
      degree: 'MSc Software Systems',
      period: '2022 – 2027',
      performance: '90*',
    },
    {
      institution: 'Sri Gopalnaidu Higher Secondary School',
      degree: 'Higher Secondary Certificate (HSC)',
      period: '2020 – 2022',
      performance: '85%',
    },
    {
      institution: 'Sri Gopalnaidu Higher Secondary School',
      degree: 'Secondary School Leaving Certificate (SSLC)',
      period: '2019 – 2020',
      performance: '84%',
    },
  ],

  certifications: [
    {
      name: 'Big Data with Apache Spark and Hadoop',
      issuer: 'IBM',
      year: '2025',
      credentialUrl: '',
    },
    {
      name: 'Foundations: Data, Data, Everywhere',
      issuer: 'Google',
      year: '2025',
      credentialUrl: '',
    },
    {
      name: 'Python for Data Science, AI & Development',
      issuer: 'IBM',
      year: '2024',
      credentialUrl: '',
    },
    {
      name: 'TCS iON Career Edge Young Professional',
      issuer: 'Tata Consultancy Services',
      year: '2024',
      credentialUrl: '',
    },
    {
      name: 'Cloud Computing and Distributed Systems',
      issuer: 'NPTEL',
      year: '2023',
      credentialUrl: '',
    },
    {
      name: 'Database Management Systems',
      issuer: 'NPTEL',
      year: '2023',
      credentialUrl: '',
    },
  ],

  coCurricular: [
    'Presented a research paper titled “A Comparative Study of Machine Learning Classifiers for Breast Cancer Detection and Classification”.',
    'Served as Class Representative (3rd Year), coordinating academic and co-curricular initiatives.',
    'Completed workshops on Spring Boot and Deep Learning with Quantum Computing at Madras Institute of Technology, Anna University, Chennai.',
  ],

  featuredRepos: [
    {
      name: 'todo_Mern',
      matchKeys: ['todomern', 'todo'],
      language: 'MERN Stack',
      description: 'Full-stack task management with MongoDB, Express, React, and Node.js.',
      url: 'https://github.com/D-Varshini14/todo_Mern',
    },
    {
      name: 'FitnessTracker',
      matchKeys: ['fitnesstracker', 'fitness'],
      language: 'TypeScript',
      description: 'Activity and fitness tracking application.',
      url: 'https://github.com/D-Varshini14/FitnessTracker',
    },
    {
      name: 'CATSparePro',
      matchKeys: ['catsparepro', 'catspare'],
      language: 'Python',
      description: 'Spare parts catalog and inventory management.',
      url: 'https://github.com/D-Varshini14/CATSparePro',
    },
    {
      name: 'laravel-crud-app',
      matchKeys: ['laravelcrud', 'larvelcruud', 'laravel', 'larvel'],
      language: 'PHP · Laravel',
      description: 'CRUD web application with Laravel and relational persistence.',
      url: 'https://github.com/D-Varshini14/laravel-crud-app',
    },
    {
      name: 'BriteSpark_Hackathon',
      matchKeys: ['britespark', 'britesp', 'hackathon'],
      language: 'Jupyter Notebook',
      description: 'Hackathon build with data-driven workflows.',
      url: 'https://github.com/D-Varshini14/BriteSpark_Hackathon',
    },
  ],
};
