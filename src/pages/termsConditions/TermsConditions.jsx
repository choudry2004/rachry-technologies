import LegalDocument from '@/components/sections/LegalDocument.jsx';
import { documentContent } from '@/data/copy/terms-conditions.js';
import { useSEO } from '@/hooks/useSEO.js';
export default function TermsConditions() {
  useSEO('/terms-conditions');
  return <LegalDocument document={documentContent} />;
}
