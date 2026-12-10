import {
  Award,
  BarChart3,
  Braces,
  Brain,
  Bug,
  Database,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  PenTool,
  Presentation,
  Smartphone,
  Users,
} from 'lucide-react';

export const PROJECT_ITEMS = [
  {
    icon: FileText,
    title: 'Mini Projects',
    desc: 'Quick, focused builds to strengthen your fundamentals.',
  },
  {
    icon: GraduationCap,
    title: 'Final Year Projects',
    desc: 'End-to-end projects built to impress your review panel.',
  },
  {
    icon: Globe,
    title: 'Web Development Projects',
    desc: 'Full-stack apps using modern, in-demand frameworks.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Projects',
    desc: 'Android, iOS, and cross-platform app builds.',
  },
  {
    icon: Brain,
    title: 'AI/ML Projects',
    desc: 'Practical machine learning projects with real datasets.',
  },
  {
    icon: Database,
    title: 'Data Science Projects',
    desc: 'From data cleaning to models that actually predict.',
  },
  {
    icon: BarChart3,
    title: 'Data Analytics Projects',
    desc: 'Dashboards and insights that tell a clear story.',
  },
];
export const DOC_ITEMS = [
  {
    icon: FileText,
    title: 'Project Documentation',
    desc: 'Reports, synopsis, and records formatted to university standard.',
  },
  {
    icon: Presentation,
    title: 'Project Presentation / PPT',
    desc: 'Slides that explain your project with confidence.',
  },
];
export const SUPPORT_ITEMS = [
  {
    icon: Bug,
    title: 'Project Support & Debugging',
    desc: 'Stuck on an error? We help you fix it and understand why.',
  },
  {
    icon: Users,
    title: 'Internship & Training',
    desc: 'Structured programs that build real, job-ready skills.',
  },
  {
    icon: Braces,
    title: 'Programming & Technology Training',
    desc: 'Hands-on training in the languages and tools that matter.',
  },
];
export const INTERNSHIP_HIGHLIGHTS = [
  {
    icon: FolderGit2,
    title: 'Real-time Project Work',
    desc: 'Build your own hands-on project — apply what you learn through practical tasks.',
  },
  {
    icon: Award,
    title: 'Internship Certificate',
    desc: 'Receive an internship certificate after successful completion and verification of your work.',
  },
  {
    icon: Users,
    title: 'Mentor Guidance',
    desc: 'A dedicated mentor reviews your work and helps you grow.',
  },
];
export const HIRING_ROLES = [
  {
    icon: Globe,
    title: 'Web Developer',
    experience: '0-1 Yrs Experience',
    criteria: [
      'Strong fundamentals in HTML5, CSS3 & JavaScript (ES6+)',
      'Hands-on experience with React.js',
      'Ability to build responsive and reusable UI components',
      'Understanding of REST APIs, JSON & asynchronous JavaScript',
      'Proficiency with Git & GitHub workflows',
      'Basic understanding of performance optimization and SEO',
      'Ability to debug issues and solve problems independently',
    ],
  },

  {
    icon: Smartphone,
    title: 'App Developer',
    experience: '0-1 Yrs Experience',
    criteria: [
      'Strong fundamentals in JavaScript / Dart',
      'Hands-on experience with React Native or Flutter',
      'Ability to build responsive and reusable mobile components',
      'Understanding of REST APIs, JSON & API integration',
      'Knowledge of state management concepts',
      'Proficiency with Git & GitHub workflows',
      'Ability to debug mobile applications and resolve issues independently',
    ],
  },

  {
    icon: PenTool,
    title: 'UI/UX Designer',
    experience: '3+ Yrs Experience',
    criteria: [
      'Strong understanding of UI/UX design principles',
      'Advanced working knowledge of Figma',
      'Ability to create wireframes, prototypes & user flows',
      'Strong understanding of responsive and accessible design',
      'Understanding of typography, color theory & visual hierarchy',
      'Ability to design consistent and reusable UI systems',
      'Strong portfolio demonstrating real-world design projects',
    ],
  },
];
export const _RESUME_ROLE_OPTIONS = ['Web Developer', 'App Developer', 'UI/UX Designer'];
export const _RESUME_EXPERIENCE_OPTIONS = ['0 - 1 Years', '1 - 2 Years', '2+ Years'];
export const copy = {
  finishYourApplicationByEmail: 'Finish your application by email',
  openTheEmailDraftAttach: 'Open the email draft, attach ',
  andSendItToTheHiringTeam: ', and send it to the hiring team.',
  openEmailDraft: 'Open email draft',
  fullName: 'Full Name',
  yourName: 'Your name',
  email: 'Email',
  youExampleCom: 'you@example.com',
  roleApplyingFor: 'Role Applying For',
  eGWebDeveloper: 'e.g. Web Developer',
  experience: 'Experience',
  eGFresher1Year: 'e.g. Fresher / 1 Year',
  resume: 'Resume',
  browse: 'Browse',
  prepareEmailApplication: 'Prepare email application',
  preferEmailSendYourResumeDirectlyTo: 'Prefer email? Send your resume directly to',
  learn: 'Learn',
  student: 'Student',
  zoneCareer: 'Zone & Career',
  weHelpStudentsBuildRealProjectsGain:
    'We help students build real projects, gain practical skills, and get ready for the industry with hands-on guidance.',
  fromYourFirstMiniProjectToA:
    "From your first mini project to a full internship with a certificate, we're with you at every step.",
  servicesWeProvide: 'Services We Provide',
  fromIdeaToAFinishedProjectWe: 'From idea to a finished project, we guide you every step.',
  projects: 'Projects',
  realBuildsAcrossTheStacksCompaniesActually:
    'Real builds across the stacks companies actually hire for.',
  internshipTraining: 'Internship & Training',
  workOnRealTimeProjectsAndGet:
    'Work on real-time projects and get a certificate on completion — training that actually counts on your resume.',
  applyForInternship: 'Apply for internship',
  documentationPresentation: 'Documentation & Presentation',
  presentYourWorkTheWayItDeserves: 'Present your work the way it deserves to be seen.',
  supportTraining: 'Support & Training',
  helpWhenYouReStuckAndSkills: "Help when you're stuck, and skills for what comes next.",
  internshipProgram: 'Internship Program',
  learnByBuildingNotJustWatching: 'Learn by building — not just watching.',
  everyInternGetsHandsOnTimeOn:
    'Every intern gets hands-on time on real, live projects alongside our team, with a certificate waiting for you at the finish line.',
  weReHiring: "We're Hiring",
  joinOurTeam100WorkFromHome: 'Join our team — 100% Work From Home.',
  fullyRemoteRolesOpenToFreshersWith:
    'Fully remote roles, open to freshers with 0-1 years of experience.',
  applyNow: 'Apply Now',
  applyWithYourResume: 'Apply with your resume',
  enterYourDetailsAndChooseYourResume:
    'Enter your details and choose your resume. In the next step, attach the file to your email and send your application.',
};

export const hero = {
  form: 'relay',
  label: copy.learn,
  title: copy.student,
  emphasis: copy.zoneCareer,
  description: copy.weHelpStudentsBuildRealProjectsGain,
  note: copy.fromYourFirstMiniProjectToA,
};

export const catalogue = {
  label: copy.servicesWeProvide,
  title: copy.fromIdeaToAFinishedProjectWe,
  groups: [
    {
      title: copy.projects,
      description: copy.realBuildsAcrossTheStacksCompaniesActually,
      items: PROJECT_ITEMS,
      span: 8,
    },
    {
      title: copy.internshipTraining,
      description: copy.workOnRealTimeProjectsAndGet,
      span: 4,
      symbol: Award,
      link: { label: copy.applyForInternship, to: '/internship' },
    },
    {
      title: copy.documentationPresentation,
      description: copy.presentYourWorkTheWayItDeserves,
      items: DOC_ITEMS,
      span: 5,
    },
    {
      title: copy.supportTraining,
      description: copy.helpWhenYouReStuckAndSkills,
      items: SUPPORT_ITEMS,
      span: 7,
    },
  ],
};
