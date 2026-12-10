import CardRail from '@/components/animations/CardRail.jsx';
import { Card, Container, Heading, Section, Text } from '@/components/ui';
import { copy, PROCESS_STEPS } from '@/data/copy/process-timeline.js';
/** Horizontal, keyboard-accessible process story with touch scrolling. */
export default function ProcessTimeline() {
  return (
    <Section id="process">
      <Container>
        <p className="type-eyebrow">{copy.howWeWork}</p>
        <Heading className="mt-4">
          {copy.fromIdeaTo} <em className="text-accent">{copy.delivery}</em>
        </Heading>
        <Text className="mt-4 max-w-2xl">{copy.aClearAndStructuredProcessKeepsEvery}</Text>
        <CardRail label={copy.howWeWork}>
          {PROCESS_STEPS.map((step) => (
            <Card key={step.number} data-tilt="">
              <span className="index-number">{step.number}</span>
              <Heading as="h3" className="mt-4">
                {step.title}
              </Heading>
              <Text className="mt-2">{step.description}</Text>
            </Card>
          ))}
        </CardRail>
      </Container>
    </Section>
  );
}
