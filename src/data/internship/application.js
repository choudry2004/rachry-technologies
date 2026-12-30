import {
  Award,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Compass,
  Hammer,
  Search,
  Users,
} from 'lucide-react';
export const PROCESS_STEPS = [
  { icon: ClipboardCheck, title: 'Apply', desc: 'Fill in the application form on this page.' },
  { icon: Compass, title: 'Select Your Domain', desc: 'Choose the track you want to work in.' },
  { icon: BookOpen, title: 'Start Learning', desc: 'Begin with the fundamentals of your domain.' },
  { icon: Users, title: 'Get Mentor Support', desc: 'Get guidance and feedback along the way.' },
  {
    icon: Hammer,
    title: 'Build Your Project',
    desc: 'Apply your learning to a practical project.',
  },
  { icon: Search, title: 'Submit & Review', desc: 'Submit your project for mentor review.' },
  {
    icon: Award,
    title: 'Receive Certificate',
    desc: 'Get your internship certificate on completion.',
  },
  {
    icon: Briefcase,
    title: 'Career / Hiring Consideration',
    desc: 'Top performers may be considered for suitable opportunities.',
  },
];

export const PRICING_INCLUDES = [
  '100% Virtual Internship',
  'Mentor support during published hours',
  'Daily concept-based tasks and weekly Google Meet',
  'Practical project with review',
  'Internship certificate',
  'Resume guidance & interview preparation',
  'Performance statement',
  'Hiring consideration for top performers',
];

export const FAQS = [
  {
    q: 'What durations and fees are available?',
    a: '1 month costs Rs. 999, 3 months costs Rs. 2,499 and 6 months costs Rs. 5,000. Duration is counted from your joining date.',
  },
  {
    q: 'Is this a paid internship with a stipend?',
    a: 'This is a fee-based learning internship. There is no stipend during the internship. After completion, strong performers may be invited to real-time projects with a stipend; selection is not guaranteed.',
  },
  {
    q: 'How are learning and support organised?',
    a: 'Learn a concept, practise it through daily tasks, and build your own project. Weekly Google Meet sessions and mentor support during published hours are included. Exact roadmaps depend on domain, duration and progress.',
  },
  {
    q: 'Is the internship completely online?',
    a: 'Yes. The Rachry Technologies Virtual Internship Program is 100% virtual, so you can take part from anywhere.',
  },
  {
    q: 'Who can apply?',
    a: 'Beginners, college students, freshers and anyone who wants to build practical skills, gain project experience and create a portfolio.',
  },
  {
    q: 'Can beginners apply?',
    a: 'Yes. The program is beginner friendly and starts from the fundamentals before moving on to practical project work.',
  },
  {
    q: 'What domains are available?',
    a: 'Explore 20 domains across software, emerging technologies, data, design and business. Eight new domains require availability confirmation.',
  },
  {
    q: 'Is mentor support provided?',
    a: 'Yes. Mentor support is available across every offered domain, including doubt clarification, project guidance, feedback and project review.',
  },
  {
    q: 'Will I work on a practical project?',
    a: 'Yes. You will work on a practical project related to your selected domain, such as a website or web app, a mobile app, a UI/UX case study and prototype, or a marketing project.',
  },
  {
    q: 'How is AI used during the internship?',
    a: 'AI tools are taught as assistants for coding, debugging, research and workflows. The focus is on fundamentals and understanding, not on generating everything automatically.',
  },
  {
    q: 'Will I receive a certificate?',
    a: 'Yes. Students who successfully complete the internship requirements and the assigned project receive an internship certificate from Rachry Technologies.',
  },
  {
    q: 'How is the certificate awarded?',
    a: 'Complete the mandatory work, submit your capstone and score at least 60%. We assess concepts (20%), daily work (20%), project results (30%), documentation and presentation (15%), and originality and problem-solving (15%).',
  },
  {
    q: 'What happens after I apply?',
    a: 'Our team reviews your application and contacts you with the next steps. No payment is taken on this page.',
  },
  {
    q: 'Is placement guaranteed?',
    a: 'No. Placement or a job is not guaranteed. Career and hiring opportunities are performance-based and subject to company requirements.',
  },
  {
    q: 'Can top-performing interns be considered for opportunities at Rachry Technologies?',
    a: 'Top-performing interns may be considered for suitable opportunities at Rachry Technologies based on company requirements and candidate performance.',
  },
];

/* ==========================================================================
   FORM LOGIC — validation + Google Form submission
   ========================================================================== */
