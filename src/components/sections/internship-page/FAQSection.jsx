import Section from '@/components/sections/internship-page/Section.jsx';
import SectionHeading from '@/components/sections/internship-page/SectionHeading.jsx';
import { Accordion } from '@/components/ui';
import { copy } from '@/data/copy/internship-page.js';
import { FAQS } from '@/data/internship.js';
export default function FAQSection() {
  return (
    <Section id="faq">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow={copy.faq} title={copy.frequentlyAskedQuestions} />
        <div className="mt-10 flex flex-col gap-3 sm:mt-12">
          {FAQS.map(({ q, a }) => (
            <Accordion key={q} title={q} className="faq-item">
              <p className="type-small px-5 pb-4 text-muted">{a}</p>
            </Accordion>
          ))}
        </div>
      </div>
    </Section>
  );
}
