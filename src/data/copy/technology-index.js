import { Braces, Brain, Database, Server, Smartphone } from 'lucide-react';
export const CATEGORIES = [
  {
    icon: Braces,
    category: 'Frontend',
    description: 'Modern, fast, and responsive user interfaces.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
  },
  {
    icon: Server,
    category: 'Backend',
    description: 'Reliable and scalable server-side systems.',
    technologies: ['Node.js', 'Python', 'Django', 'Flask'],
  },
  {
    icon: Smartphone,
    category: 'Mobile',
    description: 'Cross-platform apps that feel native.',
    technologies: ['Flutter', 'React Native'],
  },
  {
    icon: Database,
    category: 'Database',
    description: 'Structured and flexible data storage.',
    technologies: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    icon: Brain,
    category: 'AI / ML',
    description: 'Intelligent systems and smart automation.',
    technologies: ['AI & ML Technologies'],
  },
];
export const ALL_TECH = CATEGORIES.flatMap((category) => category.technologies);
export const MARQUEE_ITEMS = [...ALL_TECH, ...ALL_TECH];
export const copy = {
  technologies: 'Technologies',
  builtWith: 'Built with',
  modernTechnology: 'modern technology.',
  weChooseTechnologiesBasedOnYourProject:
    'We choose technologies based on your project requirements, performance needs, scalability, and long-term goals.',
  technologyCategories: 'technology categories',
};
