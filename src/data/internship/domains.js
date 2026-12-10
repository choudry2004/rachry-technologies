import {
  Braces,
  Brain,
  Briefcase,
  Globe,
  Keyboard,
  Lock,
  Megaphone,
  Monitor,
  PenTool,
  Server,
  Smartphone,
  UserCog,
} from 'lucide-react';
export const DOMAINS = [
  {
    icon: Globe,
    name: 'Web Development',
    desc: 'Learn to design, build and ship responsive websites and web applications.',
    skills: ['HTML & CSS', 'JavaScript', 'React', 'Git & GitHub'],
    project: 'Build a practical website or web application.',
  },
  {
    icon: Smartphone,
    name: 'App Development',
    desc: 'Learn how mobile apps are planned, built and connected to data.',
    skills: [
      'JavaScript / Dart basics',
      'React Native or Flutter',
      'API integration',
      'App UI components',
    ],
    project: 'Build a practical mobile application.',
  },
  {
    icon: PenTool,
    name: 'UI/UX Design',
    desc: 'Learn to research, design and prototype interfaces people can actually use.',
    skills: ['Figma', 'Wireframing', 'Prototyping', 'UX fundamentals'],
    project: 'Create a UI/UX case study and prototype.',
  },
  {
    icon: Megaphone,
    name: 'Digital Marketing',
    desc: 'Learn how digital campaigns are planned, run and measured.',
    skills: ['Social media marketing', 'Content planning', 'SEO basics', 'Analytics basics'],
    project: 'Work on a practical marketing workflow or project.',
  },
  {
    icon: Keyboard,
    name: 'Data Science',
    desc: 'Learn to collect, clean, analyse and present data.',
    skills: ['Python & SQL', 'Data cleaning', 'Statistics', 'Visualisation'],
    project: 'Build a sales analysis or business dashboard project.',
  },
  {
    icon: Brain,
    name: 'AI/ML',
    desc: 'Learn the basics of AI and machine learning through hands-on work.',
    skills: ['Python for AI/ML', 'Data handling', 'ML fundamentals', 'Model building basics'],
    project: 'Build a practical AI/ML project.',
  },
  {
    icon: Monitor,
    name: 'Frontend Development',
    desc: 'Learn to build the user-facing side of modern web applications.',
    skills: ['HTML & CSS', 'JavaScript', 'React', 'Responsive UI'],
    project: 'Build a responsive frontend project.',
  },
  {
    icon: Server,
    name: 'Backend Development',
    desc: 'Learn how the server side of applications is designed and built.',
    skills: ['REST APIs', 'Databases', 'Server-side logic', 'Authentication basics'],
    project: 'Build a backend / API-based practical project.',
  },
  {
    icon: UserCog,
    name: 'Human Resources',
    desc: 'Learn how organizations hire, onboard and support their people.',
    skills: [
      'Recruitment basics',
      'Resume screening',
      'Onboarding & engagement',
      'HR documentation',
    ],
    project: 'Create a practical HR workflow, such as a recruitment or onboarding plan.',
  },
  {
    icon: Lock,
    name: 'Digital Media Promoter',
    desc: 'Learn to plan posts and short videos, engage audiences and track content performance.',
    skills: ['Content planning', 'Canva', 'Short video editing', 'Performance tracking'],
    project: 'Create a content calendar or promotion campaign.',
  },
];

DOMAINS.push(
  {
    icon: Braces,
    name: 'Full Stack Development',
    desc: 'Connect frontend, backend and database into a working application.',
    skills: ['React', 'Node.js & Express', 'Databases', 'Deployment'],
    project: 'Build a notes app, job portal or online store.',
  },
  {
    icon: Briefcase,
    name: 'Business Development Associate',
    desc: 'Learn to research prospects, understand client needs and present solutions.',
    skills: ['Market research', 'Lead generation', 'Communication', 'CRM & follow-up'],
    project: 'Create a qualified lead list, pitch deck or business growth plan.',
  },
);

export const DOMAIN_NAMES = DOMAINS.map((d) => d.name);
