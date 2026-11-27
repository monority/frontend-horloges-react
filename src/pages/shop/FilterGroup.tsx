import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/** Animated chevron for collapsible filter groups. */
const Chevron = ({ open }: { open: boolean }) => (
  <motion.svg
    width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
    animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}
    className="text-white/50"
  >
    <path d="m6 9 6 6 6-6" />
  </motion.svg>
);

interface FilterGroupProps {
  title: string;
  children: ReactNode;
}

/** Collapsible filter group (used by the desktop sidebar and mobile drawer). */
export const FilterGroup = ({ title, children }: FilterGroupProps) => {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-white/[0.06] pb-5 mb-5">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between mb-4 group"
      >
        <span className="text-white/50 text-[10px] tracking-[0.25em] uppercase font-semibold group-hover:text-white/50 transition-colors">{title}</span>
        <Chevron open={open} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface FilterListProps {
  options: string[];
  value: string;
  onChange: (option: string) => void;
}

/** Radio-style option list with an active dot (shared desktop/mobile). */
export const FilterList = ({ options, value, onChange }: FilterListProps) => (
  <div className="space-y-1" role="group">
    {options.map((option) => {
      const selected = value === option;
      return (
        <button
          key={option}
          onClick={() => onChange(option)}
          aria-pressed={selected}
          className={`w-full text-left text-sm py-1.5 transition-colors flex items-center justify-between ${
            selected ? 'text-white' : 'text-white/50 hover:text-white/60'
          }`}
        >
          {option}
          {selected && <span className="w-1 h-1 rounded-full bg-white" aria-hidden="true" />}
        </button>
      );
    })}
  </div>
);
