import MotionTitle from '@/components/animations/MotionTitle.jsx';
import Sculpture from '@/components/animations/Sculpture.jsx';
import { Text } from '@/components/ui';
/** Service opening with route-specific media, sculpture and copy. */
export default function ServiceHero({ form, label, title, emphasis, description, note }) {
  return (
    <section className="chapter-hero service-chapter" data-stage="">
      <Sculpture form={form} />
      <div className="relative z-10">
        <p className="type-eyebrow mb-5">{label}</p>
        <MotionTitle>
          {title} <span className="text-accent">{emphasis}</span>
        </MotionTitle>
        <Text className="mt-6 max-w-2xl text-muted">{description}</Text>
        <p className="type-small mt-4 max-w-xl text-muted">{note}</p>
      </div>
    </section>
  );
}
