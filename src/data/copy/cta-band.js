import { Mail, MessageCircle, Phone } from 'lucide-react';

import { company } from '@/data/company.js';
export const CONTACT_OPTIONS = [
  { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref },
  { icon: Mail, label: 'Email us', value: company.email, href: company.emailHref },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: company.whatsappHref },
];
export const copy = {
  letSBuild: "Let's Build",
  haveAnIdea: 'Have an idea?',
  letSBuildIt: "Let's build it.",
  tellUsWhatYouWantToBuild:
    'Tell us what you want to build, who it is for and what you need help with. For internships or our products in development, contact us with your questions.',
  bookAFreeConsultation: 'Book a free consultation',
  noCommitmentJustAConversationAboutYour: 'No commitment. Just a conversation about your idea.',
};
