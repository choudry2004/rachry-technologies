import { Section as UiSection } from '@/components/ui';

export default function Section({ id, children }) {
  return (
    <UiSection id={id} className="editorial-section">
      <div className="relative z-10 page-width">{children}</div>
    </UiSection>
  );
}
