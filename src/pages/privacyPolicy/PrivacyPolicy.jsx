import LegalDocument from '@/components/sections/LegalDocument.jsx';
import { documentContent } from '@/data/copy/privacy-policy.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function PrivacyPolicy() {
  useSEO('/privacy-policy');
  return <LegalDocument document={documentContent} />;
}
