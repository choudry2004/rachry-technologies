import MotionTitle from '@/components/animations/MotionTitle.jsx';
import { Accordion, Heading } from '@/components/ui';
import { company } from '@/data/company.js';
/** Reader layout for both legal documents; the supplied clauses own their anchor IDs. */
export default function LegalDocument({ document: doc }) {
  return (
    <div className="document-page">
      <section className="page-width pb-20">
        <div className="mb-10">
          <p className="type-eyebrow mb-4">{doc.label}</p>
          <MotionTitle>{doc.title}</MotionTitle>
          <p className="type-small mt-4">{doc.updated}</p>
        </div>
        <p className="type-small">
          {company.legalName} | CIN: {company.cin}
          <br />
          Registered office: {company.registeredOffice}
        </p>
        <Accordion title={doc.indexLabel} className="document-index">
          <ol>
            {doc.clauses.map((clause, i) => (
              <li key={clause.id}>
                <a href={'#' + clause.id}>{doc.index[i]}</a>
              </li>
            ))}
          </ol>
        </Accordion>
        {doc.clauses.map(({ id, heading, blocks }) => (
          <section id={id} key={id}>
            <Heading className="type-subheading mb-3">{heading}</Heading>
            {blocks.map((block, i) =>
              block.items ? (
                <ul className="list-disc pl-6" key={i}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p className="my-3" key={i}>
                  {block.text}
                </p>
              ),
            )}
          </section>
        ))}
      </section>
    </div>
  );
}
