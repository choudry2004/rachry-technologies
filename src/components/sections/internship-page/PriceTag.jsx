import { copy } from '@/data/copy/internship-page.js';
import { PRICING } from '@/features/internship/config.js';
export default function PriceTag({ large = false }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="type-eyebrow uppercase tracking-wider text-muted">
        {copy.startingFee1Month}
      </span>
      <span className={`font-semibold text-accent ${large ? 'type-price-large' : 'type-price'}`}>
        {PRICING.offer}
      </span>
    </div>
  );
}
