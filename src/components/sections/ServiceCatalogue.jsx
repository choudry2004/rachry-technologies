import { Link } from 'react-router-dom';

import ServiceRow from '@/components/sections/ServiceRow.jsx';
import { Card, Container, Heading, Icon, Section } from '@/components/ui';
const widths = { 4: 'lg:col-span-4', 5: 'lg:col-span-5', 7: 'lg:col-span-7', 8: 'lg:col-span-8' };
/** @param {{label:string,title:string,groups:Array<object>}} props Service groups in editorial reading order. */
export default function ServiceCatalogue({ label, title, groups = [] }) {
  return (
    <Section>
      <Container>
        <header className="text-center">
          <p className="type-eyebrow mb-4">{label}</p>
          <Heading className="mx-auto max-w-2xl">{title}</Heading>
        </header>
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-12">
          {groups.map(({ title, description, items, symbol, link, span }) => (
            <Card key={title} data-tilt="" className={widths[span]}>
              {symbol && <Icon symbol={symbol} />}
              <Heading as="h3" className="text-accent">
                {title}
              </Heading>
              {description && <p className="type-small mt-2 text-muted">{description}</p>}
              {items && (
                <div className={'mt-6 grid gap-5 ' + (span >= 7 ? 'sm:grid-cols-2' : '')}>
                  {items.map((item) =>
                    item.icon ? (
                      <ServiceRow key={item.title} {...item} />
                    ) : (
                      <div key={item.title}>
                        <p className="type-label">{item.title}</p>
                        <p className="type-small text-muted">{item.desc}</p>
                      </div>
                    ),
                  )}
                </div>
              )}
              {link && (
                <Link className="studio-link mt-6" to={link.to}>
                  {link.label}
                </Link>
              )}
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
