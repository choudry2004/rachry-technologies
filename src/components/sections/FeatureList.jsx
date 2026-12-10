import { TiltCard } from '@/components/animations';
import { Container, Heading, Icon, Section } from '@/components/ui';
/** Editorial feature grid; numbered mode presents ordered process steps. */
export default function FeatureList({ label, title, items = [], numbered = false }) {
  return (
    <Section>
      <Container>
        <p className="type-eyebrow mb-4">{label}</p>
        <Heading className="max-w-3xl">{title}</Heading>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <TiltCard key={item.title}>
              <div className="flex items-center justify-between">
                <Icon symbol={item.icon} />
                {numbered && <span className="index-number">{String(i + 1).padStart(2, '0')}</span>}
              </div>
              <Heading as="h3" className="mt-4">
                {item.title}
              </Heading>
              <p className="type-small mt-2 text-muted">{item.desc}</p>
            </TiltCard>
          ))}
        </div>
      </Container>
    </Section>
  );
}
