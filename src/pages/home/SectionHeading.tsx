import { Reveal } from '../../components/ui/Reveal';
import { ArrowRightIcon } from '../../components/ui/icons';

interface SectionHeadingProps {
  label: string;
  title: string;
  titleId?: string;
  /** Dark-on-light variant (newsletter section) */
  light?: boolean;
  /** Optional right-aligned action (e.g. "View All") */
  action?: { label: string; onClick: () => void };
  fontSize?: string;
  className?: string;
}

/**
 * Section label + display heading, optionally with a right-aligned action.
 * Replaces the header pattern repeated across Home/Product sections.
 */
export const SectionHeading = ({
  label,
  title,
  titleId,
  light = false,
  action,
  fontSize = 'clamp(2rem, 5vw, 3.5rem)',
  className = 'mb-14',
}: SectionHeadingProps) => {
  const heading = (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <span className={`w-6 h-px ${light ? 'bg-black/30' : 'bg-white/30'}`} aria-hidden="true" />
        <span className={`text-[11px] font-semibold tracking-[0.25em] uppercase ${light ? 'text-black/60' : 'text-white/50'}`}>{label}</span>
      </div>
      <h2
        id={titleId}
        className={`${light ? 'text-[#0a0a0a]' : 'text-white'} leading-tight font-display`}
        style={{ fontSize }}
      >
        {title}
      </h2>
    </div>
  );

  if (!action) {
    return <Reveal className={className}>{heading}</Reveal>;
  }

  return (
    <div className={`flex items-end justify-between ${className}`}>
      <Reveal>{heading}</Reveal>
      <Reveal delay={0.1}>
        <button
          onClick={action.onClick}
          className="hidden sm:flex items-center gap-2 text-white/50 text-xs tracking-[0.2em] uppercase font-medium hover:text-white transition-colors border-b border-transparent hover:border-white/30 pb-0.5"
        >
          {action.label}
          <ArrowRightIcon />
        </button>
      </Reveal>
    </div>
  );
};
