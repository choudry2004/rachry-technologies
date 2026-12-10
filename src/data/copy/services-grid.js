import { Braces, ChartColumnIncreasing, GraduationCap } from 'lucide-react';

import { serviceCopy } from '@/data/home.js';
export const SERVICES = [
  {
    icon: Braces,
    title: 'Build',
    ...serviceCopy.build,
    path: '/services/software-it',
  },
  {
    icon: ChartColumnIncreasing,
    title: 'Grow',
    ...serviceCopy.grow,
    path: '/services/digital-marketing',
  },
  {
    icon: GraduationCap,
    title: 'Learn',
    ...serviceCopy.learn,
    path: '/services/student-zone',
  },
];
export const copy = {
  whatWeDo: 'What We Do',
  buildGrowLearn: 'Build. Grow. Learn.',
};
