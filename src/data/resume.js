// All content below mirrors Shahzadee Bano's resume word-for-word.
// Edit here and the whole site updates.

export const profile = {
  name: 'Shahzadee Bano',
  firstName: 'Shahzadee',
  title: 'Senior MERN Stack Developer',
  headline: ['React.js', 'Next.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'AWS'],
  location: 'Islamabad, Pakistan',
  phone: '+92 332 8339093',
  phoneHref: 'tel:+923328339093',
  whatsappHref: 'https://wa.me/923328339093',
  email: 'kshahzadi371@gmail.com',
  roles: [
    'Senior MERN Stack Developer',
    'React.js & Next.js Developer',
    'Node.js & Express.js API Builder',
    'MongoDB & AWS Practitioner',
  ],
};

export const summary = [
  'MERN Stack Developer with 4+ years of full-stack development experience building, maintaining, and supporting scalable web applications. Experienced in developing modern frontend applications using React.js, Next.js, JavaScript, TypeScript, and Tailwind CSS, alongside backend services and RESTful APIs using Node.js and Express.js. Hands-on experience with MongoDB, SQL Server, database design, API integration, authentication, authorization, application security, and AWS cloud deployment and support.',
  'Skilled in building responsive user interfaces, reusable React components, server-rendered and SEO-friendly web pages with Next.js, and utility-first styling with Tailwind CSS. Experienced in backend development, database optimization, JWT authentication, third-party integrations, debugging, testing, and production support.',
  'Knowledgeable in developing modular application architectures and integrating frontend components with backend APIs to deliver reliable end-to-end functionality. Familiar with Git-based version control, CI/CD workflows, Docker-based environments, and application monitoring. Focused on writing clean, reusable code, improving application performance and security, and collaborating with development, QA, DevOps, and business teams throughout the software development lifecycle.',
];

// Short, human framing of the summary — every point is taken from the resume.
export const values = [
  {
    icon: 'LayoutDashboard',
    title: 'Interfaces people enjoy using',
    text: 'Responsive, accessible UIs and reusable React components, with server-rendered, SEO-friendly pages in Next.js and clean Tailwind CSS styling.',
  },
  {
    icon: 'Server',
    title: 'APIs that hold up in production',
    text: 'RESTful services in Node.js and Express.js with input validation, error handling, JWT, OAuth 2.0 and role-based access control.',
  },
  {
    icon: 'Database',
    title: 'Data that stays fast',
    text: 'MongoDB data models and SQL Server work — database design, query optimization and indexing that keep applications quick.',
  },
  {
    icon: 'Users',
    title: 'A teammate across the lifecycle',
    text: 'Code reviews, testing and production support alongside development, QA, DevOps and business teams — from first commit to deployment on AWS.',
  },
];

export const experience = [
  {
    role: 'Senior MERN Stack Developer',
    company: 'SoftVolta',
    location: 'Islamabad, Pakistan',
    period: 'October 2024 – Present',
    current: true,
    points: [
      'Develop and maintain full-stack web applications using MongoDB, Express.js, React.js, Next.js, Node.js, JavaScript, and TypeScript.',
      'Build responsive, accessible user interfaces using React.js, Next.js, Tailwind CSS, HTML5, and CSS3.',
      'Develop reusable UI components, layouts, and frontend modules to improve maintainability and consistency.',
      'Design, develop, and maintain RESTful APIs and backend services using Node.js and Express.js.',
      'Implement Next.js features for modern web application routing, page rendering, and frontend performance optimization, where applicable.',
      'Design and maintain MongoDB data models and database operations, while working with SQL Server where required.',
      'Implement authentication, authorization, JWT, OAuth 2.0, role-based access control, and secure API practices.',
      'Integrate third-party APIs and external services for payments, notifications, reporting, and business workflows.',
      'Support application deployment, monitoring, troubleshooting, and maintenance using AWS cloud services.',
      'Participate in code reviews, testing, performance optimization, CI/CD workflows, Docker-based environments, and production support.',
      'Collaborate with development, QA, DevOps, and business teams to deliver scalable and maintainable application features.',
    ],
  },
  {
    role: 'Full Stack Developer',
    company: 'Cloud Quik',
    location: 'Islamabad, Pakistan',
    period: 'Oct 2022 – Sep 2024',
    current: false,
    points: [
      'Developed and maintained full-stack web applications using React.js, Next.js, Node.js, Express.js, MongoDB, JavaScript, and TypeScript.',
      'Built responsive frontend pages and reusable UI components using React.js, Tailwind CSS, HTML5, and CSS3.',
      'Developed and integrated RESTful APIs and backend services supporting business workflows, user management, reporting, transactions, and third-party integrations.',
      'Used Next.js for frontend routing, page development, and rendering features where required by application architecture.',
      'Worked with MongoDB and SQL Server to support database design, data modeling, query optimization, and application data requirements.',
      'Implemented JWT authentication, OAuth 2.0, role-based authorization, input validation, and secure coding practices.',
      'Developed reusable application components and maintainable backend modules following established software engineering practices.',
      'Integrated external APIs and third-party services to support business requirements and application functionality.',
      'Participated in technical design, testing, code reviews, debugging, and issue resolution.',
      'Supported application deployment, maintenance, and production troubleshooting in collaboration with development and operations teams.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'MERN Stack Development',
    icon: 'Layers',
    items: [
      'MongoDB, Express.js, React.js, Node.js',
      'Full-Stack Web Application Development',
      'RESTful API Development and Integration',
      'JavaScript, TypeScript',
      'HTML5, CSS3, Bootstrap',
      'Responsive Web Development',
      'Reusable UI Components and Application Modules',
    ],
  },
  {
    title: 'Frontend Development',
    icon: 'Monitor',
    items: [
      'React.js and Next.js',
      'Tailwind CSS, Bootstrap, HTML5, and CSS3',
      'JavaScript and TypeScript',
      'Responsive Web Design and Mobile-First Development',
      'Reusable UI Components and Component-Based Architecture',
      'Frontend Routing and API Integration',
      'Server-Side Rendering (SSR) and Static Site Generation (SSG) with Next.js, where applicable',
    ],
  },
  {
    title: 'Backend Development',
    icon: 'Server',
    items: [
      'Node.js and Express.js',
      'REST API Design and Development',
      'Server-Side Business Logic',
      'Third-Party API Integration',
      'Input Validation and Error Handling',
      'Authentication and Authorization',
    ],
  },
  {
    title: 'Database Development',
    icon: 'Database',
    items: [
      'MongoDB',
      'Microsoft SQL Server',
      'Database Design and Data Modeling',
      'Query Optimization and Indexing',
      'Data Access and Database Operations',
    ],
  },
  {
    title: 'Cloud & Deployment',
    icon: 'Cloud',
    items: [
      'Amazon Web Services (AWS)',
      'Amazon EC2',
      'Amazon S3',
      'Amazon RDS',
      'AWS IAM',
      'Amazon CloudWatch',
      'Cloud Application Deployment and Support',
      'Application Monitoring and Logging',
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: 'Wrench',
    items: [
      'Git, GitHub, GitLab',
      'CI/CD Pipelines',
      'Docker',
      'Kubernetes',
      'Automated Build and Deployment',
      'Application Troubleshooting and Monitoring',
    ],
  },
  {
    title: 'Security',
    icon: 'ShieldCheck',
    items: [
      'JWT Authentication',
      'OAuth 2.0',
      'Role-Based Access Control (RBAC)',
      'Secure API Development',
      'Input Validation',
      'Secrets Management',
      'SOLID Principles and Design Patterns',
      'Code Reviews, Testing, and Debugging',
    ],
  },
];

// The marquee strip of core tools (all from the resume).
export const coreStack = [
  'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript',
  'JavaScript', 'Tailwind CSS', 'SQL Server', 'AWS', 'Docker', 'Kubernetes',
  'JWT', 'OAuth 2.0', 'Git', 'CI/CD',
];

export const projects = [
  {
    title: 'Enterprise Business Management Platform',
    stack: 'MERN Stack, Next.js, Tailwind CSS & AWS',
    icon: 'Building',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'TypeScript', 'AWS'],
    points: [
      'Developed and maintained enterprise business applications using MongoDB, Express.js, React.js, Next.js, and Node.js.',
      'Built responsive dashboards, reusable UI components, and application layouts using React.js, Next.js, Tailwind CSS, JavaScript, and TypeScript.',
      'Developed modules for user management, approval workflows, role-based access, reporting, notifications, and administration.',
      'Designed and implemented RESTful APIs and backend services using Node.js and Express.js.',
      'Designed MongoDB schemas and optimized database queries and data operations.',
      'Implemented JWT authentication, role-based access control, input validation, and secure API practices.',
      'Supported application deployment, monitoring, troubleshooting, and maintenance using AWS services.',
    ],
  },
  {
    title: 'Cloud-Based Healthcare Management Platform',
    stack: 'MERN Stack & AWS',
    icon: 'HeartPulse',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'AWS'],
    points: [
      'Developed a cloud-based healthcare management application using MongoDB, Express.js, React.js, Next.js, and Node.js.',
      'Built responsive healthcare dashboards, patient management interfaces, appointment pages, and administrative components using React.js and Tailwind CSS.',
      'Developed modules for patient management, appointments, healthcare workflows, reporting, and administration.',
      'Built and maintained secure RESTful APIs with authentication, authorization, input validation, and exception handling.',
      'Designed MongoDB data models and database operations to support healthcare workflows.',
      'Supported application deployment, monitoring, logging, and troubleshooting using AWS cloud services.',
    ],
  },
  {
    title: 'Hospital Management System',
    stack: 'MERN Stack & AWS',
    icon: 'Stethoscope',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'JWT', 'AWS'],
    points: [
      'Developed and maintained a healthcare management application for patient records, appointments, user management, reporting, and administration.',
      'Developed responsive frontend pages and reusable components using React.js, Next.js, Tailwind CSS, JavaScript, and CSS3.',
      'Built backend services and RESTful APIs using Node.js and Express.js.',
      'Designed MongoDB schemas and database operations to support application data management.',
      'Implemented JWT authentication, role-based access control, input validation, and secure API communication.',
      'Integrated third-party APIs and external services to support healthcare workflows.',
      'Supported deployment, logging, debugging, testing, and application maintenance using the relevant AWS services.',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Software Engineering',
  school: 'Gomal University',
  location: 'Dera Ismail Khan, Pakistan',
  year: '2020',
};
