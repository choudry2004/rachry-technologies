import { Heading as UiHeading, Text as UiText } from '@/components/ui';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left' : 'mx-auto text-center';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="type-eyebrow mb-4 uppercase tracking-[0.25em] text-accent sm:tracking-[0.3em]">
          {eyebrow}
        </p>
      )}
      <UiHeading className="tracking-tight text-ink">{title}</UiHeading>
      {subtitle && <UiText className="type-body mt-4 text-muted sm:mt-5">{subtitle}</UiText>}
    </div>
  );
}
