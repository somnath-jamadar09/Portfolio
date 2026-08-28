export const resumeData = {
  profile: {
    name: 'Somnath Jamadar',
    title: 'Full-Stack & Backend Engineer | Java & Spring Boot Specialist',
    headline: 'Final-year Computer Engineering student at SPPU (CGPA 8.00+) crafting resilient distributed systems, high-throughput Spring Boot microservices, and responsive web applications.',
    email: 'jamadarsomnath0930@gmail.com',
    phone: '+91 9545737051',
    location: 'Pune, Maharashtra, India',
    cgpa: '8.00+',
    github_url: 'https://github.com/somnath-jamadar09',
    linkedin_url: 'https://www.linkedin.com/in/somnath-jamadar',
    summary: 'Final-year Computer Engineering student at SPPU (CGPA 8.00+) . Works with Core Java, Spring Boot, Spring MVC, Hibernate/JPA, and REST APIs on the backend, React.js on the frontend, and has a solid DSA-in-Java base. Reached the finals in two hackathons; interned in full stack development and machine learning.',
    bio: 'Passionate Software Engineer specializing in scalable backend architectures, distributed systems, and modern full-stack web applications. Experienced in developing enterprise-grade systems with Spring Boot, ACID-compliant transactional flows, Redis caching, microservices, and React.js frontends. Reached national-level hackathon finals and delivered high-impact software solutions.'
  },
  stats: {
    cgpa: '8.00+ / 10.0',
    hackathons: '3x Finalist',
    projectsCount: '4+ Core',
    certificationsCount: 'Verified Proofs',
    primaryStack: 'Java & Spring Boot'
  },
  skills: [
    { category: 'Programming Languages', name: 'Java (Core & Advanced)', proficiency: 95, icon: 'Coffee', tags: ['OOP', 'Collections', 'Concurrency', 'Generics', 'Stream API'] },
    { category: 'Programming Languages', name: 'Python', proficiency: 88, icon: 'Code', tags: ['Automation', 'ML Pipelines', 'Fast Scripting', 'Data Preprocessing'] },
    { category: 'Programming Languages', name: 'JavaScript / ES6+', proficiency: 90, icon: 'FileCode', tags: ['Async/Await', 'DOM', 'Modern Web APIs', 'Event-Driven'] },
    { category: 'Backend & Architecture', name: 'Spring Boot & Spring MVC', proficiency: 95, icon: 'Server', tags: ['Microservices', 'RESTful APIs', 'Spring Security', 'Spring Data JPA'] },
    { category: 'Backend & Architecture', name: 'Hibernate & JPA', proficiency: 90, icon: 'Database', tags: ['Entity Mapping', 'Caching', 'Query Optimization', 'Connection Pooling'] },
    { category: 'Backend & Architecture', name: 'Distributed Systems & Scalability', proficiency: 85, icon: 'Network', tags: ['Fault Tolerance', 'Load Balancing', 'Idempotency', 'Microservices'] },
    { category: 'Backend & Architecture', name: 'FastAPI, Django & Flask', proficiency: 82, icon: 'Terminal', tags: ['Async Python Services', 'Rapid Prototyping', 'Model Serving'] },
    { category: 'Backend & Architecture', name: 'Node.js & Express.js', proficiency: 85, icon: 'Layers', tags: ['REST APIs', 'Middleware', 'Event Loops', 'Realtime WebSockets'] },
    { category: 'Databases & Caching', name: 'MySQL & PostgreSQL', proficiency: 92, icon: 'Database', tags: ['Complex Queries', 'Indexing', 'Transactions', 'Normalization'] },
    { category: 'Databases & Caching', name: 'Redis', proficiency: 88, icon: 'Zap', tags: ['In-memory Caching', 'Distributed Locks', 'Session Management'] },
    { category: 'Databases & Caching', name: 'MongoDB', proficiency: 80, icon: 'HardDrive', tags: ['NoSQL', 'Document Aggregation', 'Schema Design'] },
    { category: 'Cloud & Infrastructure', name: 'AWS (EC2, Lambda, S3, DynamoDB)', proficiency: 84, icon: 'Cloud', tags: ['Serverless', 'Cloud Storage', 'Compute Instances', 'IAM'] },
    { category: 'Cloud & Infrastructure', name: 'Docker & Kubernetes (AKS)', proficiency: 82, icon: 'Box', tags: ['Containerization', 'Multi-stage Builds', 'Pod Management'] },
    { category: 'Cloud & Infrastructure', name: 'CI/CD & Git/GitHub', proficiency: 90, icon: 'GitBranch', tags: ['Version Control', 'GitHub Actions', 'Automated Testing'] },
    { category: 'Cloud & Infrastructure', name: 'Linux & Bash Scripting', proficiency: 88, icon: 'Terminal', tags: ['Shell Scripting', 'Cron Jobs', 'Server Hardening'] },
    { category: 'Frontend Technologies', name: 'React.js & Next.js', proficiency: 88, icon: 'Layout', tags: ['Hooks', 'State Management', 'SSR/SSG', 'Responsive UI'] },
    { category: 'Frontend Technologies', name: 'TailwindCSS & Modern UI', proficiency: 92, icon: 'Palette', tags: ['Glassmorphism', 'Animations', 'Flexbox/Grid', 'Dark Mode'] },
    { category: 'AI & Analytics', name: 'TensorFlow & PyTorch', proficiency: 80, icon: 'Cpu', tags: ['Neural Networks', 'Classification', 'Deep Learning'] },
    { category: 'AI & Analytics', name: 'NumPy & Pandas', proficiency: 86, icon: 'PieChart', tags: ['Data Cleaning', 'Vectorized Ops', 'Feature Engineering'] },
    { category: 'AI & Analytics', name: 'Generative AI (Gemini & OpenAI API)', proficiency: 90, icon: 'Sparkles', tags: ['Prompt Engineering', 'Embeddings', 'Async Microservices'] }
  ],
  projects: [
    {
      id: 1,
      title: 'Multi-Vendor Marketplace Backend',
      category: 'E-Commerce & Distributed Systems',
      tagline: 'Enterprise multi-vendor e-commerce engine with concurrency-locked inventory & state-machine checkout',
      tech_stack: 'Spring Boot, Spring Security (JWT), Hibernate/JPA, MySQL, Redis, Razorpay',
      techList: ['Spring Boot', 'Spring Security', 'JWT', 'Hibernate/JPA', 'MySQL', 'Redis', 'Razorpay'],
      description: 'Engineered a highly resilient, high-concurrency role-based (Admin, Vendor, Customer) e-commerce marketplace backend. Solved inventory race conditions during flash sales using Redis distributed locks and transactional isolation.',
      architecture: 'Decoupled layered architecture with JWT-based Spring Security filter chain, Redis distributed locking for cart checkout synchronization, automated Razorpay webhook confirmation handler, and an order lifecycle state machine (Placed -> Confirmed -> Dispatched -> Delivered/Cancelled).',
      highlights: [
        'Role-based access control (Admin/Vendor/Customer) via Spring Security + JWT',
        'Inventory-locked atomic checkout preventing overselling under heavy concurrent spikes',
        'Finite Order State Machine guaranteeing predictable status transitions and refunds',
        'Razorpay payment gateway integration with cryptographic signature verification',
        'Redis-cached cart session store reducing database reads by 80%'
      ],
      github_url: 'https://github.com/somnath-jamadar09',
      live_url: 'https://github.com/somnath-jamadar09',
      featured: 1
    },
    {
      id: 2,
      title: 'Hospital Appointment & Patient Record System',
      category: 'Healthcare & Systems Engineering',
      tagline: 'Healthcare management platform with slot-conflict-free scheduling & EHR access control',
      tech_stack: 'Spring Boot, Spring Security, Hibernate/JPA, MySQL, Quartz Scheduler',
      techList: ['Spring Boot', 'Spring Security', 'Hibernate', 'MySQL', 'Quartz', 'REST API'],
      description: 'Developed an enterprise healthcare administration platform managing doctor availability, patient electronic health records (EHR), and automated appointment lifecycle reminders.',
      architecture: 'Spring Boot microservices architecture with Quartz cron scheduling, field-level access control via Spring AOP interceptors, and relational locking preventing duplicate slot reservations.',
      highlights: [
        'Role-based backend (Doctor/Patient/Admin) with strict field-level access control on medical history',
        'Slot-conflict-free appointment booking algorithm with time-window collision checks',
        'Automated scheduled SMS/Email reminder service orchestrated via Spring @Scheduled & Quartz',
        'Comprehensive audit trails logging sensitive patient record reads and modifications',
        'Clean RESTful architecture with pagination, sorting, and standardized DTO validation'
      ],
      github_url: 'https://github.com/somnath-jamadar09',
      live_url: 'https://github.com/somnath-jamadar09',
      featured: 1
    },
    {
      id: 3,
      title: 'Digital Wallet & Fund Transfer System',
      category: 'Fintech & Transactional Systems',
      tagline: 'High-security ACID-compliant financial ledger & peer-to-peer wallet system',
      tech_stack: 'Spring Boot, Spring Security, Hibernate/JPA, MySQL, REST API',
      techList: ['Spring Boot', 'Spring Security', 'Optimistic Locking', 'Hibernate', 'MySQL', 'JWT + 2FA'],
      description: 'Built a fintech digital wallet infrastructure handling peer-to-peer fund transfers, multi-tier fraud prevention checks, and immutable double-entry ledger accounting.',
      architecture: 'Financial double-entry bookkeeping ledger architecture utilizing Spring @Transactional with optimistic locking (@Version) to prevent double-spending anomalies and race conditions under peak traffic.',
      highlights: [
        'ACID-compliant fund transfers using @Transactional with optimistic locking against double-spending',
        'Immutable double-entry ledger history ensuring zero balance discrepancies',
        'Multi-factor authentication (JWT + Time-based OTP verification)',
        'Real-time fraud rule engine enforcing daily transaction limits & suspicious velocity alerts',
        'Full audit log and instant ledger reconciliation reports'
      ],
      github_url: 'https://github.com/somnath-jamadar09',
      live_url: 'https://github.com/somnath-jamadar09',
      featured: 1
    },
    {
      id: 4,
      title: 'AI-Powered Resume & Job Matching Platform',
      category: 'AI-Integrated & Microservices',
      tagline: 'Intelligent resume parsing and real-time semantic job-fit scoring engine',
      tech_stack: 'Spring Boot, Microservices, Gemini/OpenAI API, Redis, MySQL',
      techList: ['Spring Boot', 'Microservices', 'Gemini API', 'OpenAI', 'Redis Cache', 'MySQL'],
      description: 'Architected an AI-powered talent matching engine that parses resumes, extracts structured competencies, and calculates real-time semantic job-fit scores for candidate pipelines.',
      architecture: 'Spring Boot orchestrator coordinating with a Python/Node AI microservice via REST/gRPC. Features non-blocking @Async processing, semantic embeddings, and Redis response caching.',
      highlights: [
        'Spring Boot core service orchestrating AI microservices (Gemini & OpenAI API)',
        'Async non-blocking background queue (@Async) for heavy PDF parsing and vector scoring',
        'Redis-cached AI inferences slashing repeated API queries and cutting latency by 75%',
        'Weighted skill-gap analysis matrix highlighting exact missing keywords for applicants',
        'Dynamic recruiter dashboard for batch resume evaluations and ranking'
      ],
      github_url: 'https://github.com/somnath-jamadar09',
      live_url: 'https://github.com/somnath-jamadar09',
      featured: 1
    }
  ],
  experiences: [
    {
      id: 1,
      role: 'Web Dev Intern',
      company: 'CodSoft Pvt Ltd',
      type: 'Remote Internship',
      duration: 'Jan 2026 - Feb 2026',
      location: 'Remote',
      description: 'Developed responsive full-stack web applications and contributed to frontend UI components and REST API integration.',
      highlights: [
        'Engineered responsive web applications leveraging React, CSS3, and JavaScript',
        'Collaborated on REST API integration, state management, and reusable UI component libraries',
        'Optimized DOM rendering performance and ensured cross-browser consistency'
      ],
      skills_used: 'React.js, JavaScript, REST APIs, HTML5/CSS3, Git',
      skillsList: ['React.js', 'JavaScript', 'REST APIs', 'HTML5/CSS3', 'Git'],
      link: 'https://drive.google.com/file/d/1hER1ebKUFV4g3bXSkFMB5Yr7L_Y7CbL0/view?usp=drive_link',
      proof_label: 'View CodSoft Internship Proof'
    },
    {
      id: 2,
      role: 'Machine Learning Intern',
      company: 'Prodigy Infotech',
      type: 'Remote Internship',
      duration: 'Feb 2026 - Mar 2026',
      location: 'Remote',
      description: 'Built and evaluated ML classification/regression models in Python; handled data preprocessing and feature engineering.',
      highlights: [
        'Implemented end-to-end data preprocessing pipelines and feature engineering workflows with Pandas and NumPy',
        'Trained and benchmarked supervised learning models (Random Forests, Logistic Regression, XGBoost)',
        'Generated model performance evaluations using ROC-AUC curves, precision-recall matrices, and confusion charts'
      ],
      skills_used: 'Python, Scikit-Learn, Pandas, NumPy, Machine Learning, Data Analytics',
      skillsList: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Machine Learning', 'Data Analytics'],
      link: 'https://drive.google.com/file/d/1s6g0B708t95yAnpQ7ZSbiopoKONuNnqp/view?usp=drive_link',
      proof_label: 'View Prodigy Infotech Internship Proof'
    }
  ],
  education: [
    {
      id: 1,
      degree: 'BE (Computer Engineering)',
      institution: 'SPPU University (Savitribai Phule Pune University)',
      duration: '2023 - Present',
      score: 'CGPA: 8.00+ / 10',
      details: 'Specialization in Software Engineering, Distributed Systems, Data Structures & Algorithms in Java, Database Management Systems, Computer Networks, and Operating Systems.'
    },
    {
      id: 2,
      degree: 'Class 12th HSC Board',
      institution: 'Maharashtra State Board of Secondary & Higher Secondary Education',
      duration: '2021 - 2022',
      score: null,
      details: 'Science Stream (Physics, Chemistry, Mathematics, Computer Science). Built foundational expertise in analytical problem-solving and algorithmic thinking.'
    },
    {
      id: 3,
      degree: 'Class 10th SSC Board',
      institution: 'Maharashtra State Board of Secondary & Higher Secondary Education',
      duration: '2019 - 2020',
      score: null,
      details: 'Secondary School Certificate examination with comprehensive foundation across Mathematics, Science, and English.'
    }
  ],
  achievements: [
    {
      id: 1,
      title: 'TOP 7 Finalist at MIT ADT Hackathon',
      rank_badge: 'Top 7 National Finalist',
      event_name: 'MIT ADT Hackathon (Fintech Domain)',
      description: 'Contributed as core backend engineer for "AI LOAN RISK PREDICTOR", building real-time risk scoring algorithms and high-speed API microservices under intense 36-hour sprint.',
      domain: 'Fintech & AI',
      link: null
    },
    {
      id: 2,
      title: 'Top 50 Finalist at VIT APEX 2.0',
      rank_badge: 'Top 50 out of 2300+ Teams',
      event_name: 'VIT APEX 2.0 Hackathon',
      description: 'Shortlisted among top 50 teams nationwide out of 2,300+ participating engineering teams. Designed the backend & data verification engine for "OSINT RUMOUR VERIFICATION PLATFORM".',
      domain: 'OSINT & Cyber Security',
      link: 'https://drive.google.com/file/d/1-O59mK37GiMHgTF6FFZkBR4aGSoVoRSl/view?usp=drive_link'
    },
    {
      id: 3,
      title: 'Finalist at MIT YOLO Hackathon',
      rank_badge: 'Selected Hackathon Finalist',
      event_name: 'MIT YOLO National Hackathon',
      description: 'Shortlisted as finalist for designing high-performance automation and software engineering solutions under hackathon pressure.',
      domain: 'Software Engineering & Automation',
      link: 'https://drive.google.com/file/d/14Iczi7_1kIqdbOYEmKMoybhSdEtouPUZ/view?usp=drive_link'
    }
  ],
  certifications: [
    {
      id: 1,
      title: 'DSA in JAVA Certification',
      issuer: 'ApnaCollege',
      description: 'Comprehensive mastery of Data Structures and Algorithms in Java, including Graphs, Dynamic Programming, Bit Manipulation, Trees, and Recursion.',
      badge_name: 'Mastery in Data Structures & Algorithms (Java)',
      link: 'https://drive.google.com/file/d/12Mq1W_3rcbzt2dlEVRk6ZhOhqUBCgnJU/view?usp=drive_link'
    },
    {
      id: 2,
      title: 'IBM Level 1 Badge Certification',
      issuer: 'IBM',
      description: 'Successfully earned Level 1 IBM credential for developing and deploying an enterprise conversational chatbot utilizing NLP and intelligent query routing.',
      badge_name: 'IBM Certified Level 1 Chatbot Developer',
      link: 'https://drive.google.com/file/d/1b-ck8BjuZhbjwaiWrggeQSApLBcMnzLR/view?usp=drive_link'
    }
  ]
};
