import { BarChart3 } from 'lucide-react';
import {
  ChartColumnIncreasing,
  ClipboardList,
  Clock,
  Compass,
  Compass as CompassIcon,
  FileBarChart,
  Fingerprint,
  LineChart,
  Mail,
  MapPin,
  PenLine,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Target,
  Timer,
  UserCheck,
  Users,
} from 'lucide-react';

export const SOCIAL_ITEMS = [
  {
    icon: Share2,
    title: 'Social Media Marketing & Management',
    desc: 'Consistent posting and community management across platforms.',
  },
  {
    icon: PenLine,
    title: 'Content Writing',
    desc: 'Copy that sounds like your brand, written for how people actually read.',
  },
  {
    icon: Compass,
    title: 'Social Media Marketing Strategy',
    desc: 'A plan tied to real goals, not just a content calendar.',
  },
];
export const SEARCH_ITEMS = [
  {
    icon: Search,
    title: 'SEO',
    desc: 'Rank higher for the searches your customers are already making.',
  },
  {
    icon: Fingerprint,
    title: 'Google Ads / PPC',
    desc: 'Paid campaigns built around cost per lead, not just clicks.',
  },
  {
    icon: MapPin,
    title: 'Google Business Profile Management',
    desc: 'Show up correctly and consistently in local search and maps.',
  },
  {
    icon: ChartColumnIncreasing,
    title: 'Local SEO',
    desc: 'Get found by people searching near your business.',
  },
];
export const LEADS_ITEMS = [
  {
    icon: Mail,
    title: 'Email Marketing',
    desc: 'Sequences that nurture leads without spamming them.',
  },
  {
    icon: Target,
    title: 'Lead Generation',
    desc: 'Campaigns built to fill your pipeline, not just your inbox.',
  },
  {
    icon: Users,
    title: 'Influencer Marketing',
    desc: 'Partnerships with creators your audience already trusts.',
  },
  {
    icon: LineChart,
    title: 'Landing Page Optimization',
    desc: "Pages tuned to convert the traffic you're already paying for.",
  },
  {
    icon: LineChart,
    title: 'Conversion Rate Optimization',
    desc: 'Small changes, tested properly, that move the numbers that matter.',
  },
];
export const ANALYTICS_ITEMS = [
  {
    icon: LineChart,
    title: 'Analytics & Performance Reporting',
    desc: "Clear numbers on what's working, sent on a schedule you can act on.",
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Marketing',
    desc: 'Campaigns built around cart value, repeat purchase, and margin.',
  },
];
export const WHY_US = [
  {
    icon: FileBarChart,
    title: 'Data-backed strategy',
    desc: 'Every campaign starts with your numbers, not a template.',
  },
  {
    icon: UserCheck,
    title: 'A dedicated account manager',
    desc: 'One person who knows your business, not a rotating team.',
  },
  {
    icon: Clock,
    title: 'Transparent reporting',
    desc: "Monthly reports that show spend, results, and what's next.",
  },
  {
    icon: ShieldCheck,
    title: 'Clear engagement terms',
    desc: 'Discuss campaign scope, budget, reporting and engagement terms before starting.',
  },
];
export const PROCESS = [
  {
    icon: ClipboardList,
    title: 'Audit',
    desc: 'We review your current presence, traffic, and where leads drop off.',
  },
  {
    icon: CompassIcon,
    title: 'Strategy',
    desc: 'A channel plan built around your budget and your goals.',
  },
  {
    icon: Rocket,
    title: 'Execute',
    desc: 'Campaigns go live across the channels that make sense for you.',
  },
  {
    icon: Timer,
    title: 'Report & optimize',
    desc: "We track results monthly and adjust what isn't pulling weight.",
  },
];
export const copy = {
  grow: 'Grow',
  digitalMarketing: 'Digital Marketing',
  businessGrowth: '& Business Growth',
  weHelpBusinessesStrengthenTheirDigitalPresence:
    'We help businesses strengthen their digital presence, reach the right audience, and turn attention into meaningful growth.',
  strategyExecutionAndReportingRunByOne:
    "Strategy, execution, and reporting, run by one team that treats your budget like it's their own.",
  servicesWeProvide: 'Services We Provide',
  accelerateYourBusinessGrowthWithOurSolutions:
    'Accelerate your business growth with our solutions.',
  leadsConversion: 'Leads & Conversion',
  turningTrafficAndAttentionIntoPeopleWho:
    'Turning traffic and attention into people who actually buy.',
  analyticsECommerce: 'Analytics & E-commerce',
  seeASampleReport: 'See a sample report',
  searchLocal: 'Search & Local',
  gettingFoundByThePeopleAlreadySearching: 'Getting found by the people already searching for you.',
  socialContent: 'Social & Content',
  consistentPresenceAndAVoicePeopleRecognize: 'Consistent presence and a voice people recognize.',
  whyWorkWithUs: 'Why Work With Us',
  marketingThatReportsBackInNumbersNot: 'Marketing that reports back in numbers, not vibes.',
  howWeWork: 'How We Work',
  fromAuditToResultsInFourSteps: 'From audit to results, in four steps.',
  item0: '0',
};

export const hero = {
  form: 'signal',
  label: copy.grow,
  title: copy.digitalMarketing,
  emphasis: copy.businessGrowth,
  description: copy.weHelpBusinessesStrengthenTheirDigitalPresence,
  note: copy.strategyExecutionAndReportingRunByOne,
};

export const benefits = {
  label: copy.whyWorkWithUs,
  title: copy.marketingThatReportsBackInNumbersNot,
  items: WHY_US,
  numbered: false,
};

export const process = {
  label: copy.howWeWork,
  title: copy.fromAuditToResultsInFourSteps,
  items: PROCESS,
  numbered: true,
};

export const catalogue = {
  label: copy.servicesWeProvide,
  title: copy.accelerateYourBusinessGrowthWithOurSolutions,
  groups: [
    {
      title: copy.leadsConversion,
      description: copy.turningTrafficAndAttentionIntoPeopleWho,
      items: LEADS_ITEMS,
      span: 7,
    },
    {
      title: copy.analyticsECommerce,
      items: ANALYTICS_ITEMS,
      span: 5,
      symbol: BarChart3,
      link: { label: copy.seeASampleReport, to: '/contact' },
    },
    {
      title: copy.searchLocal,
      description: copy.gettingFoundByThePeopleAlreadySearching,
      items: SEARCH_ITEMS,
      span: 7,
    },
    {
      title: copy.socialContent,
      description: copy.consistentPresenceAndAVoicePeopleRecognize,
      items: SOCIAL_ITEMS,
      span: 5,
    },
  ],
};
