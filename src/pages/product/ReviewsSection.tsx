import { Stars } from '../../components/ui/Stars';
import { DEMO_REVIEWS } from '../../data/demoReviews';
import { DEFAULT_RATING } from '../../config/constants';

interface ReviewsSectionProps {
  rating: number;
}

/** Reviews tab content — average, breakdown and demo review list. */
export const ReviewsSection = ({ rating }: ReviewsSectionProps) => (
  <div className="max-w-2xl space-y-6">
    {/* Average */}
    <div className="flex items-center gap-6 pb-6 border-b border-white/[0.06]">
      <div className="text-center">
        <p className="text-white text-5xl font-bold font-display">{rating || DEFAULT_RATING}</p>
        <div className="flex justify-center mt-1">
          <Stars rating={rating || DEFAULT_RATING} size={12} className="text-white/50" />
        </div>
        <p className="text-white/50 text-xs mt-1">{DEMO_REVIEWS.length} reviews</p>
      </div>
      <div className="flex-1 space-y-1.5">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = DEMO_REVIEWS.filter((r) => r.rating === star).length;
          const pct = (count / DEMO_REVIEWS.length) * 100;
          return (
            <div key={star} className="flex items-center gap-2">
              <span className="text-white/50 text-[10px] w-3">{star}</span>
              <div className="flex-1 h-px bg-white/10">
                <div className="h-px bg-white/40" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-white/50 text-[10px] w-4">{count}</span>
            </div>
          );
        })}
      </div>
    </div>

    {/* Review list */}
    {DEMO_REVIEWS.map((r) => (
      <div key={r.name} className="pb-6 border-b border-white/[0.06]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-white/10 flex items-center justify-center text-white/50 text-xs font-bold">
              {r.name[0]}
            </div>
            <span className="text-white/70 text-sm font-medium">{r.name}</span>
          </div>
          <span className="text-white/50 text-xs">{r.date}</span>
        </div>
        <div className="mb-2 ml-10">
          <Stars rating={r.rating} size={11} className="text-white/50" />
        </div>
        <p className="text-white/50 text-sm leading-relaxed ml-10">{r.text}</p>
      </div>
    ))}
  </div>
);
