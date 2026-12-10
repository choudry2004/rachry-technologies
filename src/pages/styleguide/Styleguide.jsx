import { Circle } from 'lucide-react';
import { useState } from 'react';

import { Magnetic, Parallax, Reveal, SpotlightCard, TiltCard } from '@/components/animations';
import { FormField } from '@/components/forms/FormField.jsx';
import * as UI from '@/components/ui';
import { routeComponents } from '@/config/routes.jsx';
/** Development catalogue mounted only by the Vite development server. */
export default function Styleguide() {
  const [preview, setPreview] = useState('');
  const [open, setOpen] = useState(false);
  return (
    <UI.Container>
      <UI.Section>
        <UI.Heading as="h1">Studio styleguide</UI.Heading>
        <UI.Text>Type, materials and controls</UI.Text>
        {['h2', 'h3', 'h4', 'h5', 'h6'].map((tag) => (
          <UI.Heading as={tag} key={tag}>
            {tag} · Editorial typography
          </UI.Heading>
        ))}
        <div className="studio-actions">
          {['paper', 'ink', 'accent', 'tint', 'line'].map((token) => (
            <UI.Badge key={token} style={{ borderBottom: '5px solid var(--' + token + ')' }}>
              {token}
            </UI.Badge>
          ))}
        </div>
      </UI.Section>
      <UI.Section>
        <UI.Card data-tilt="" data-reveal="">
          <UI.Icon symbol={Circle} />
          <UI.Icon symbol={Circle} size="feature" />
          <UI.Counter value={26} />
          <UI.Badge>Badge</UI.Badge>
          <UI.Text>Card, spotlight and tilt</UI.Text>
          <div className="studio-actions">
            <UI.Button onClick={() => setOpen(true)}>Open dialog</UI.Button>
            <UI.Button tone="quiet" onClick={() => setOpen(true)}>
              Quiet action
            </UI.Button>
            <UI.Link href="#fields">Fields</UI.Link>
          </div>
        </UI.Card>
        <UI.Accordion title="Disclosure">Expanded text</UI.Accordion>
        <UI.Tabs
          label="Sample tabs"
          items={[
            { label: 'One', content: 'First panel' },
            { label: 'Two', content: 'Second panel' },
          ]}
        />
        <UI.Marquee>Marquee sample</UI.Marquee>
      </UI.Section>
      <UI.Section>
        <UI.Heading>Motion samples</UI.Heading>
        <Reveal>
          <UI.Text>Scroll reveal</UI.Text>
        </Reveal>
        <Parallax className="specimen">
          <div className="sculpture-depth">Parallax plate</div>
        </Parallax>
        <TiltCard>Tilt and light</TiltCard>
        <SpotlightCard>Pointer spotlight</SpotlightCard>
        <Magnetic onClick={() => setOpen(true)}>Magnetic action</Magnetic>
      </UI.Section>
      <UI.Section id="fields">
        <FormField name="name" label="Name">
          <UI.Input id="name" />
        </FormField>
        <FormField name="note" label="Message">
          <UI.Textarea id="note" />
        </FormField>
        <FormField name="choice" label="Choice">
          <UI.Select id="choice">
            <option>Example option</option>
          </UI.Select>
        </FormField>
      </UI.Section>
      <UI.Section>
        <UI.Heading>Page components in context</UI.Heading>
        <FormField name="preview-page" label="Preview a composition">
          <UI.Select id="preview-page" value={preview} onChange={(e) => setPreview(e.target.value)}>
            <option value="">Choose a page</option>
            {[...Object.keys(routeComponents), '/404.html'].map((url) => (
              <option key={url}>{url}</option>
            ))}
          </UI.Select>
        </FormField>
        {preview && (
          <iframe
            className="w-full min-h-screen mt-6 border border-line"
            title="Component composition preview"
            src={preview}
          />
        )}
      </UI.Section>
      <UI.Modal open={open} onClose={() => setOpen(false)} label="Sample modal">
        <UI.Card>
          <UI.Button onClick={() => setOpen(false)}>Close dialog</UI.Button>
        </UI.Card>
      </UI.Modal>
    </UI.Container>
  );
}
