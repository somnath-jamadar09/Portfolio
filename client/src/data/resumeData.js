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
      title: 'OSINT Multimodal Verification Engine',
      category: 'AI & Cybersecurity',
      tagline: 'Multimodal OSINT platform for verifying rumours and claims across text and media — Top 50 of 2300 teams at VIT APEX 2.0',
      tech_stack: 'Python, FastAPI, Multimodal AI, OSINT',
      techList: ['Python', 'FastAPI', 'Multimodal AI', 'OSINT', 'Computer Vision', 'NLP'],
      description: 'Built an open-source intelligence (OSINT) platform that verifies rumours and claims across text and media using multimodal AI. Developed for VIT APEX 2.0 hackathon, where the team ranked in the top 50 out of 2,300+ participating teams.',
      architecture: 'FastAPI backend orchestrating multimodal AI pipelines for cross-modal claim verification. Integrates text NLP with image/video analysis to score credibility using open-source intelligence signals.',
      highlights: [
        'Top 50 out of 2,300+ teams at VIT APEX 2.0 national hackathon',
        'Multimodal AI pipeline verifying claims across text, images, and media simultaneously',
        'OSINT signal aggregation from public sources to enrich fact-checking context',
        'FastAPI async backend enabling high-throughput concurrent verification requests',
        'Real-time credibility scoring with explainable AI evidence chains'
      ],
      github_url: 'https://github.com/somnath-jamadar09/Hackathon',
      live_url: 'https://github.com/somnath-jamadar09/Hackathon',
      featured: 1
    },
    {
      id: 2,
      title: 'MarketHub — Smart Multi-Vendor E-Commerce Platform',
      category: 'E-Commerce & Full-Stack',
      tagline: 'Smart multi-vendor marketplace with role-based access, JWT auth, and Razorpay payment integration',
      tech_stack: 'JWT, bcrypt, MySQL, Razorpay',
      techList: ['JWT', 'bcrypt', 'MySQL', 'Razorpay', 'Role-Based Access Control', 'REST API'],
      description: 'A multi-vendor marketplace platform featuring role-based access control for Admin, Vendor, and Customer roles. Secured with JWT authentication and bcrypt password hashing, with Razorpay integrated for seamless payment processing.',
      architecture: 'Layered backend architecture with a JWT-based auth guard, bcrypt-hashed credential storage, role-scoped route protection for Admin/Vendor/Customer, and a Razorpay webhook handler for payment confirmation and order state updates.',
      highlights: [
        'Role-based access control (Admin/Vendor/Customer) with scoped route permissions',
        'Secure JWT authentication with bcrypt password hashing for credential safety',
        'Razorpay payment gateway integration with webhook-driven order confirmation',
        'Vendor product management with inventory tracking and order lifecycle handling',
        'Admin dashboard for platform-wide oversight, user management, and sales reporting'
      ],
      github_url: 'https://github.com/somnath-jamadar09/IITB-Hackathon',
      live_url: 'https://github.com/somnath-jamadar09/IITB-Hackathon',
      featured: 1
    },
    {
      id: 3,
      title: 'Self-Hosted Air-Gapped Hackathon Platform',
      category: 'DevOps & Platform Engineering',
      tagline: 'Fully offline hackathon management platform with Docker Compose deployment and AI-powered judging normalization',
      tech_stack: 'MERN, FastAPI, Docker Compose',
      techList: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'FastAPI', 'Python', 'Docker Compose'],
      description: 'A self-hosted hackathon management platform designed to run completely offline (air-gapped). Features a Python/FastAPI microservice for intelligent judging score normalization and a full MERN stack frontend and backend, all orchestrated with Docker Compose for zero-dependency deployment.',
      architecture: 'MERN stack for core platform functionality (team registration, submissions, leaderboards) paired with a Python/FastAPI sidecar service for judging normalization. Docker Compose enables single-command, fully air-gapped deployment with no external network dependency.',
      highlights: [
        'Fully air-gapped operation — runs 100% offline with no internet dependency',
        'Python/FastAPI judging normalization service for fair, bias-corrected score aggregation',
        'Docker Compose orchestration enabling one-command deployment on any machine',
        'MERN stack platform with team registration, project submissions, and live leaderboard',
        'Designed for real hackathon environments where network reliability cannot be guaranteed'
      ],
      github_url: 'https://github.com/somnath-jamadar09/DogFood-Hackathon-Main',
      live_url: 'https://github.com/somnath-jamadar09/DogFood-Hackathon-Main',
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
    },
    {
      id: 4,
      title: 'Rank 1 in Round 3 – Devfusion 4.O, IIT Bombay',
      rank_badge: 'Rank 1 · Top 7 Finalist',
      event_name: 'Devfusion 4.O – The Developers Hackathon, IIT Bombay',
      description: 'Achieved Rank 1 in the 3rd round and secured a place among the Top 7 Finalists at Devfusion 4.O, the premier developers hackathon hosted by IIT Bombay.',
      domain: 'Software Engineering',
      link: 'https://drive.google.com/drive/u/0/folders/1-X_pD8gdhtPxHqX0M667E1JoGhh36-3W'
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
