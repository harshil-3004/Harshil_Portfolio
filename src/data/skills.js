export const skillClusters = [
  {
    id: 'frontend',
    label: 'Interface & Client',
    index: '01',
    accent: '#c0c0c0',
    summary: 'Component systems, responsive layout engines, and interactive client state.',
    items: [
      {
        id: 'html',
        name: 'HTML',
        layer: 'Core Markup',
        role: 'Semantic document structure, accessible landmarks, and clean SEO metadata.',
        connections: ['css', 'javascript', 'react', 'tailwind'],
      },
      {
        id: 'css',
        name: 'CSS',
        layer: 'Visual Styling',
        role: 'Modern Grid, Flexbox, 3D transforms, custom properties, and fluid responsive design.',
        connections: ['html', 'tailwind', 'mui', 'react'],
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        layer: 'Core Language',
        role: 'Primary engineering language across async APIs, state logic, and full-stack apps.',
        connections: ['react', 'node', 'express', 'rest-api'],
      },
      {
        id: 'react',
        name: 'React.js',
        layer: 'UI Architecture',
        role: 'Single-page apps, custom hooks, Context + useReducer flows, and Redux Toolkit.',
        connections: ['javascript', 'tailwind', 'mui', 'rest-api', 'git'],
      },
      {
        id: 'tailwind',
        name: 'Tailwind CSS',
        layer: 'Design System',
        role: 'Rapid token-driven styling and responsive utility composition.',
        connections: ['css', 'react', 'html'],
      },
      {
        id: 'mui',
        name: 'Material UI',
        layer: 'Component Suite',
        role: 'Structured UI primitives and accessible data-heavy layouts.',
        connections: ['react', 'css'],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Server & Security',
    index: '02',
    accent: '#dc143c',
    summary: 'RESTful backend architecture, authentication pipelines, and business logic.',
    items: [
      {
        id: 'node',
        name: 'Node.js',
        layer: 'Runtime',
        role: 'Server-side JavaScript runtime powering backend services and real-time tooling.',
        connections: ['javascript', 'express', 'mongodb', 'jwt'],
      },
      {
        id: 'express',
        name: 'Express.js',
        layer: 'API Framework',
        role: 'Modular routing, middleware chains, request validation, and error handling.',
        connections: ['node', 'rest-api', 'jwt', 'mongodb', 'mysql'],
      },
      {
        id: 'rest-api',
        name: 'REST APIs',
        layer: 'Interface Contract',
        role: 'Clean resource endpoints connecting React & mobile clients with backend services.',
        connections: ['express', 'react', 'javascript', 'jwt'],
      },
      {
        id: 'jwt',
        name: 'JWT Authentication',
        layer: 'Auth & Access',
        role: 'Stateless token verification, protected routes, and role-aware middleware.',
        connections: ['express', 'node', 'rest-api'],
      },
    ],
  },
  {
    id: 'data',
    label: 'Data & Foundations',
    index: '03',
    accent: '#9ca3af',
    summary: 'Document and relational persistence paired with foundational CS languages.',
    items: [
      {
        id: 'mongodb',
        name: 'MongoDB',
        layer: 'NoSQL Database',
        role: 'Schema modeling with Mongoose ODM and Atlas cloud persistence across MERN & mobile apps.',
        connections: ['node', 'express', 'sql'],
      },
      {
        id: 'mysql',
        name: 'MySQL',
        layer: 'Relational DB',
        role: 'Structured relational schemas, normalized tables, and transactional queries.',
        connections: ['sql', 'express'],
      },
      {
        id: 'sql',
        name: 'SQL basics',
        layer: 'Query Foundations',
        role: 'Core joins, filtering, aggregations, and relational table operations.',
        connections: ['mysql', 'mongodb', 'python'],
      },
      {
        id: 'python',
        name: 'Python basics',
        layer: 'Programming Basics',
        role: 'Foundational problem solving, scripting, and algorithmic syntax.',
        connections: ['javascript', 'sql'],
      },
      {
        id: 'git',
        name: 'Git & GitHub',
        layer: 'Version Control',
        role: 'Branching workflows, clean commit history, repository maintenance, and collaboration.',
        connections: ['react', 'node', 'javascript'],
      },
    ],
  },
];

export const allSkills = skillClusters.flatMap((cluster) =>
  cluster.items.map((item) => ({
    ...item,
    clusterId: cluster.id,
    clusterLabel: cluster.label,
    clusterAccent: cluster.accent,
  }))
);

export default skillClusters;
