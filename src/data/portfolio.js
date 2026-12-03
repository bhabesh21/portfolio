export const profile = {
  name: 'Bhabesh Mohapatra',
  role: 'Full Stack Developer (MERN)',
  email: 'bapudeveloper09@gmail.com',
  phone: '+91 8327723287',
  phoneLink: '+918327723287',
  githubUrl: null,
  linkedinUrl: 'https://linkedin.com/in/bhabesh-mohapatra-9462bb230',
  location: 'Bhubaneswar, Odisha, India',
  experience: '3+ years',
  company: 'Rixosys Pvt. Ltd.',
  resume: '/Bhabesh-Mohapatra-Resume.pdf',
}

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vue.js', 'Next.js', 'Bootstrap', 'Redux', 'Tailwind CSS', 'TypeScript'],
  },
  {
    title: 'Backend',
    icon: 'backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
  },
  {
    title: 'Database',
    icon: 'database',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Payment integration',
    icon: 'payments',
    skills: ['Stripe', 'Recurring Invoices', 'Subscription Billing'],
  },
  {
    title: 'Tools',
    icon: 'tools',
    skills: ['Git', 'GitHub', 'Postman', 'Docker', 'VS Code'],
  },
]

export const experiencePoints = [
  'Developed and maintained scalable full-stack applications using React.js, Node.js and MongoDB across multiple client projects.',
  'Built and integrated RESTful APIs for internal and external use.',
  'Designed and implemented responsive user interfaces for seamless use across devices.',
  'Managed website hosting and production deployment from configuration through go-live.',
  'Developed server-side authentication, business logic and database operations.',
  'Designed MongoDB database schemas for complex application requirements.',
  'Collaborated with teams on code reviews, bug fixes and feature development following agile practices.',
]

export const projects = [
  {
    number: '01',
    name: 'GymDesk',
    kind: 'Gym management SaaS',
    summary: 'A gym management platform for Indian gyms, covering members, QR attendance, UPI renewals and automated WhatsApp reminders.',
    accent: 'gymdesk',
    mark: 'GYMDESK',
    url: 'https://gymdesk.krivyom.com/',
    image: '/gymdesk-dashboard.png',
    stack: ['Flutter', 'Firebase', 'QR Attendance', 'UPI', 'WhatsApp API'],
    features: [
      'Member management with digital profiles and renewals.',
      'QR-based gym check-in and attendance tracking.',
      'UPI renewal workflows and payment tracking.',
      'Automated WhatsApp reminders and a free gym website.',
    ],
  },
  {
    number: '02',
    name: 'Customer Relationship Management (CRM)',
    kind: 'Full-stack web application',
    summary: 'A comprehensive CRM platform covering the sales pipeline, customer operations and automated billing workflows.',
    accent: 'crm',
    mark: 'CRM',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'JWT', 'Bootstrap'],
    features: [
      'Contacts, leads, proposals and customer management.',
      'Projects, invoices and recurring invoice automation.',
      'Stripe invoice payments, recurring billing and customer management.',
      'Role-based access control and secure authentication.',
    ],
  },
  {
    number: '03',
    name: 'Human Resource Management (HRM)',
    kind: 'Full-stack web application',
    summary: 'An HR platform for staff operations, role permissions, attendance and leave approval workflows.',
    accent: 'hrm',
    mark: 'PEOPLE',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bootstrap'],
    features: [
      'Staff directory and role and permission management.',
      'Attendance check-in/check-out tracking with work-hours calculation.',
      'Leave management and approval workflows.',
    ],
  },
  {
    number: '04',
    name: 'Invorail — Invoice Management System',
    kind: 'Full-stack invoice platform',
    summary: 'A complete invoice management system with full-stack ownership, built as part of a two-member team.',
    accent: 'invorail',
    mark: 'INVO',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe', 'Bootstrap'],
    features: [
      'Backend APIs, database connections and frontend UI.',
      'Stripe one-time payment processing and customer creation.',
      'Payment cancellation and recurring invoice automation.',
    ],
  },
  {
    number: '05',
    name: 'Online Food Ordering System',
    kind: 'Full-stack web application',
    summary: 'A food-ordering experience for discovering restaurants, placing orders and following live order progress.',
    accent: 'food',
    mark: 'ORDER',
    stack: ['Vue.js', 'Vuetify', 'Node.js', 'REST APIs', 'MySQL', 'Axios'],
    features: [
      'Restaurant listings, category filtering and a dynamic-price cart.',
      'Online order management and real-time order status.',
      'Admin dashboard and image upload for menus and restaurant profiles.',
      'State management, form validation and REST API integration.',
    ],
  },
]

export const services = [
  { title: 'Full Stack Development', icon: 'layers', detail: 'End-to-end web applications, from thoughtful interfaces to reliable server-side systems.' },
  { title: 'React.js Development', icon: 'react', detail: 'Responsive, component-driven frontend experiences built around real user needs.' },
  { title: 'Backend API Development', icon: 'server', detail: 'REST APIs, authentication and business logic designed to support growing products.' },
  { title: 'Database Management', icon: 'database', detail: 'Practical data models and schema design with MongoDB and MySQL.' },
  { title: 'Responsive Web Design', icon: 'monitor', detail: 'Interfaces designed to work smoothly across mobile, tablet and desktop.' },
  { title: 'Payment Gateway Integration', icon: 'credit-card', detail: 'Stripe integrations for one-time payments, recurring invoices and subscriptions.' },
]
