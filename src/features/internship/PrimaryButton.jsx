import { Loader2 } from 'lucide-react';

import { Button, Icon as UiIcon } from '@/components/ui';
export default function PrimaryButton({
  children,
  onClick,
  type = 'button',
  full = false,
  className = '',
  disabled = false,
  loading = false,
}) {
  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-busy={loading || undefined}
      className={`type-control inline-flex items-center justify-center gap-2 rounded-full bg-tint px-7 py-3.5 text-ink transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 ${
        full ? 'w-full' : 'w-full sm:w-auto'
      } ${className}`}
    >
      {loading ? (
        <>
          {' '}
          {children}
          <UiIcon
            symbol={Loader2}
            className="shrink-0 animate-spin rounded-full bg-paper"
            aria-hidden="true"
          />
        </>
      ) : (
        children
      )}
    </Button>
  );
}
