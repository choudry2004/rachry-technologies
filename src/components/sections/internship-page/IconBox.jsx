import { Icon as UiIcon } from '@/components/ui';

export default function IconBox({ icon: Icon, className = 'h-10 w-10' }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-xl bg-tint ${className}`}>
      <UiIcon symbol={Icon} aria-hidden="true" />
    </div>
  );
}
