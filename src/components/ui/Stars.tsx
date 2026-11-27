interface StarsProps {
  rating: number;
  size?: number;
  className?: string;
}

/**
 * 5-star rating display — fills up to floor(rating).
 * Color comes from the parent via `className` (e.g. text-white/50).
 */
export const Stars = ({ rating, size = 11, className = '' }: StarsProps) => (
  <div className={`flex gap-0.5 ${className}`} aria-hidden="true">
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24"
        fill={i <= Math.floor(rating) ? 'currentColor' : 'none'}
        stroke="currentColor" strokeWidth="2"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </div>
);
