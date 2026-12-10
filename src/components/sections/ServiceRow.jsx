import { Icon as UiIcon } from '@/components/ui';
export default function ServiceRow({ icon: Icon, title, desc }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-tint">
        <UiIcon symbol={Icon} aria-hidden="true" />
      </div>
      <div>
        <p className="type-label text-muted">{title}</p>
        <p className="type-small mt-0.5 text-muted">{desc}</p>
      </div>
    </div>
  );
}
