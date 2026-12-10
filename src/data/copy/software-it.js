import { Layers } from 'lucide-react';
import {
  Bot,
  Braces,
  Brain,
  Building2,
  ClipboardList,
  Clock,
  Compass,
  FileBarChart,
  Globe,
  Layout,
  ListChecks,
  Mail,
  Rocket,
  Server,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Timer,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react';

export const DEV_ITEMS = [
  {
    icon: Globe,
    title: 'Website Development',
    desc: 'Fast, responsive sites built to convert visitors into customers.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Native and cross-platform apps for iOS and Android.',
  },
  {
    icon: Layout,
    title: 'Custom Web Application Development',
    desc: 'Web apps built around how your team actually works.',
  },
  {
    icon: Braces,
    title: 'Custom Software Development',
    desc: 'Bespoke software when off-the-shelf tools fall short.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Development',
    desc: 'Storefronts built to handle real traffic and real checkouts.',
  },
];
export const AI_ITEMS = [
  {
    icon: Bot,
    title: 'AI & Automation Solutions',
    desc: 'Automate the repetitive work so your team can focus elsewhere.',
  },
  {
    icon: Brain,
    title: 'AI/ML Application Development',
    desc: 'Custom models and applications built around your data.',
  },
];
export const BUSINESS_ITEMS = [
  {
    icon: Building2,
    title: 'Digital Campus Solutions for Schools',
    desc: 'Help your school move towards a digital campus with software planned around your academic and operational requirements.',
  },
  {
    icon: Building2,
    title: 'ERP Solutions',
    desc: 'Connect operations, finance, and inventory in one system.',
  },
  { icon: Users, title: 'CRM Solutions', desc: 'Track every customer relationship in one place.' },
];
export const SUPPORT_ITEMS = [
  {
    icon: Wrench,
    title: 'Software Maintenance & Support',
    desc: 'Ongoing fixes, updates, and support after launch.',
  },
  {
    icon: ListChecks,
    title: 'Website Maintenance',
    desc: 'Uptime, security patches, and content updates handled.',
  },
  {
    icon: Server,
    title: 'Domain & Hosting Solutions',
    desc: 'Reliable hosting and domain management, fully managed.',
  },
  {
    icon: Mail,
    title: 'Business Email Solutions',
    desc: 'Professional email set up and running on your domain.',
  },
];
export const WHY_US = [
  {
    icon: FileBarChart,
    title: 'Built around your workflow',
    desc: 'Every build starts with how your team actually operates.',
  },
  {
    icon: UserCheck,
    title: 'A dedicated engineer',
    desc: 'One person who knows your codebase, not a rotating team.',
  },
  { icon: Clock, title: 'Clear timelines', desc: 'You know what ships, and when, from week one.' },
  {
    icon: ShieldCheck,
    title: 'Support after launch',
    desc: 'We stay on to fix, patch, and improve, not just ship and go.',
  },
];
export const PROCESS = [
  {
    icon: ClipboardList,
    title: 'Scope',
    desc: 'We map your requirements, systems, and constraints.',
  },
  {
    icon: Compass,
    title: 'Plan',
    desc: 'A technical plan and timeline built around your priorities.',
  },
  { icon: Rocket, title: 'Build', desc: 'Development in short cycles, with regular check-ins.' },
  { icon: Timer, title: 'Support', desc: "We maintain, patch, and improve after you're live." },
];
export const PLATFORMS = [
  'React',
  'Next.js',
  'Node.js',
  'Python',
  'Django',
  'Flutter',
  'React Native',
  'MySQL',
  'PostgreSQL',
  'MongoDB',
];
export const copy = {
  build: 'Build',
  software: 'Software',
  itSolutions: '& IT Solutions',
  customSoftwareDevelopmentForBusinessesAndDigital:
    'Custom software development for businesses and digital campus solutions for schools, planned around your requirements.',
  shareYourWorkflowAndGoalsWeAgree:
    'Share your workflow and goals. We agree the scope, deliverables, timeline and pricing with you before work begins.',
  servicesWeProvide: 'Services We Provide',
  accelerateYourBusinessGrowthWithOurSolutions:
    'Accelerate your business growth with our solutions.',
  development: 'Development',
  websitesAppsAndSoftwareBuiltAroundYour:
    'Websites, apps, and software built around your business.',
  aiAutomation: 'AI & Automation',
  talkToUsAboutYourUseCase: 'Talk to us about your use case',
  maintenanceSupport: 'Maintenance & Support',
  keepingWhatWeBuildRunningAfterLaunch: 'Keeping what we build running after launch.',
  businessSystems: 'Business Systems',
  theSystemsThatRunYourOperationsDay: 'The systems that run your operations day to day.',
  whyWorkWithUs: 'Why Work With Us',
  softwareThatKeepsWorkingAfterTheHandoff: 'Software that keeps working after the handoff.',
  howWeWork: 'How We Work',
  fromScopeToSupportInFourSteps: 'From scope to support, in four steps.',
  item0: '0',
  platformsWeUse: 'Platforms We Use',
  builtOnToolsTrustedByDevelopersWorldwide: 'Built on tools trusted by developers worldwide.',
};

export const hero = {
  form: 'circuit',
  label: copy.build,
  title: copy.software,
  emphasis: copy.itSolutions,
  description: copy.customSoftwareDevelopmentForBusinessesAndDigital,
  note: copy.shareYourWorkflowAndGoalsWeAgree,
};

export const benefits = {
  label: copy.whyWorkWithUs,
  title: copy.softwareThatKeepsWorkingAfterTheHandoff,
  items: WHY_US,
  numbered: false,
};

export const process = {
  label: copy.howWeWork,
  title: copy.fromScopeToSupportInFourSteps,
  items: PROCESS,
  numbered: true,
};

export const catalogue = {
  label: copy.servicesWeProvide,
  title: copy.accelerateYourBusinessGrowthWithOurSolutions,
  groups: [
    {
      title: copy.development,
      description: copy.websitesAppsAndSoftwareBuiltAroundYour,
      items: DEV_ITEMS,
      span: 7,
    },
    {
      title: copy.aiAutomation,
      items: AI_ITEMS,
      span: 5,
      symbol: Layers,
      link: { label: copy.talkToUsAboutYourUseCase, to: '/contact' },
    },
    {
      title: copy.maintenanceSupport,
      description: copy.keepingWhatWeBuildRunningAfterLaunch,
      items: SUPPORT_ITEMS,
      span: 7,
    },
    {
      title: copy.businessSystems,
      description: copy.theSystemsThatRunYourOperationsDay,
      items: BUSINESS_ITEMS,
      span: 5,
    },
  ],
};
