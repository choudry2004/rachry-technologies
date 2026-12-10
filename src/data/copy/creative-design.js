import { Presentation } from 'lucide-react';
import {
  Clapperboard,
  Clock,
  FileText,
  Film,
  Fingerprint,
  Image,
  Layers,
  Layout,
  ListChecks,
  PackageCheck,
  Palette,
  PenTool,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Video,
  Zap,
} from 'lucide-react';

export const DESIGN_ITEMS = [
  {
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'Interfaces that are intuitive to use and easy to build on.',
  },
  {
    icon: Sparkles,
    title: 'Logo Design',
    desc: 'A mark that holds up on a business card and a billboard.',
  },
  {
    icon: Fingerprint,
    title: 'Brand Identity Design',
    desc: 'Colours, type, and voice that stay consistent everywhere.',
  },
  { icon: Image, title: 'Graphic Design', desc: 'Visuals for everything from decks to packaging.' },
];
export const SOCIAL_ITEMS = [
  {
    icon: Share2,
    title: 'Social Media Creative Design',
    desc: 'Scroll-stopping posts, carousels, and stories.',
  },
  {
    icon: Layers,
    title: 'Banner & Poster Design',
    desc: 'Clear messaging that reads at a glance, up close or from afar.',
  },
  {
    icon: FileText,
    title: 'Brochure & Flyer Design',
    desc: 'Print-ready layouts that sell without shouting.',
  },
];
export const VIDEO_ITEMS = [
  {
    icon: Video,
    title: 'Video Editing',
    desc: 'Clean cuts, pacing, and sound that keep viewers watching.',
  },
  {
    icon: Film,
    title: 'Reels & Short-form Video Editing',
    desc: 'Built for retention on Instagram, YouTube Shorts, and TikTok.',
  },
  { icon: Zap, title: 'Motion Graphics', desc: 'Animated logos, lower-thirds, and kinetic text.' },
  {
    icon: Clapperboard,
    title: 'Product / Promotional Video Editing',
    desc: 'Videos that turn features into reasons to buy.',
  },
];
export const WHY_US = [
  {
    icon: Clock,
    title: 'Fast turnaround',
    desc: 'Most requests delivered within 48–72 hours, without cutting corners.',
  },
  {
    icon: ListChecks,
    title: 'Feedback and revisions',
    desc: 'Agree on review stages and revision scope as part of your project brief.',
  },
  {
    icon: UserCheck,
    title: 'A dedicated designer',
    desc: 'One point of contact who learns your brand, not a rotating team.',
  },
  {
    icon: ShieldCheck,
    title: 'Agreed deliverables',
    desc: 'Confirm final formats, editable files and usage requirements before starting.',
  },
];
export const PROCESS = [
  {
    icon: Search,
    title: 'Discovery',
    desc: 'We learn your brand, audience, and what the piece needs to do.',
  },
  {
    icon: PenTool,
    title: 'Concept',
    desc: 'A few directions to react to, before we commit to one.',
  },
  {
    icon: Layout,
    title: 'Design',
    desc: 'We build out the chosen direction in full, with your feedback baked in.',
  },
  {
    icon: PackageCheck,
    title: 'Delivery',
    desc: "Final files, source files, and a walkthrough of what's included.",
  },
];
export const copy = {
  create: 'Create',
  creative: 'Creative',
  designSolutions: '& Design Solutions',
  weCraftVisualsAndBrandExperiencesThat:
    'We craft visuals and brand experiences that make businesses stand out and connect with their audience — from the first logo sketch to the final export.',
  designMotionAndPresentationWorkHandledBy:
    'Design, motion, and presentation work, handled by one team that stays with your brand from project to project.',
  servicesWeProvide: 'Services We Provide',
  designsThatCaptureAttentionAndBuildBrand:
    'Designs that capture attention and build brand identity.',
  design: 'Design',
  theVisualFoundationYourBrandRunsOn: 'The visual foundation your brand runs on.',
  presentationPptDesign: 'Presentation / PPT Design',
  decksThatPitchReportAndCloseDeals: 'Decks that pitch, report, and close deals — not just inform.',
  getAQuote: 'Get a quote',
  socialPrintCreative: 'Social & Print Creative',
  contentBuiltForTheFeedAndThe: 'Content built for the feed and the shelf.',
  videoMotion: 'Video & Motion',
  footageAndMotionWorkCutForRetention: 'Footage and motion work cut for retention.',
  whyWorkWithUs: 'Why Work With Us',
  designSupportThatFeelsLikeAnIn: 'Design support that feels like an in-house team.',
  howWeWork: 'How We Work',
  fromBriefToFinalFilesInFour: 'From brief to final files, in four steps.',
  item0: '0',
};

export const hero = {
  form: 'bloom',
  label: copy.create,
  title: copy.creative,
  emphasis: copy.designSolutions,
  description: copy.weCraftVisualsAndBrandExperiencesThat,
  note: copy.designMotionAndPresentationWorkHandledBy,
};

export const benefits = {
  label: copy.whyWorkWithUs,
  title: copy.designSupportThatFeelsLikeAnIn,
  items: WHY_US,
  numbered: false,
};

export const process = {
  label: copy.howWeWork,
  title: copy.fromBriefToFinalFilesInFour,
  items: PROCESS,
  numbered: true,
};

export const catalogue = {
  label: copy.servicesWeProvide,
  title: copy.designsThatCaptureAttentionAndBuildBrand,
  groups: [
    {
      title: copy.design,
      description: copy.theVisualFoundationYourBrandRunsOn,
      items: DESIGN_ITEMS,
      span: 8,
    },
    {
      title: copy.presentationPptDesign,
      description: copy.decksThatPitchReportAndCloseDeals,
      span: 4,
      symbol: Presentation,
      link: { label: copy.getAQuote, to: '/contact' },
    },
    {
      title: copy.socialPrintCreative,
      description: copy.contentBuiltForTheFeedAndThe,
      items: SOCIAL_ITEMS,
      span: 5,
    },
    {
      title: copy.videoMotion,
      description: copy.footageAndMotionWorkCutForRetention,
      items: VIDEO_ITEMS,
      span: 7,
    },
  ],
};
