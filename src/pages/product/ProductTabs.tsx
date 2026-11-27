import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '../../types';
import { ReviewsSection } from './ReviewsSection';
import { DEMO_REVIEWS } from '../../data/demoReviews';

const TABS = ['Description', 'Specifications', 'Reviews'];

export type ProductTab = (typeof TABS)[number];

interface ProductTabsProps {
  product: Product;
  selectedSize: number | string | null;
  selectedColor: string | null;
  activeTab: ProductTab;
  onChange: (tab: ProductTab) => void;
}

/**
 * Description / Specifications / Reviews tab block.
 * Note: specs are demo values shown for every product (no spec backend).
 */
export const ProductTabs = ({ product, selectedSize, selectedColor, activeTab, onChange }: ProductTabsProps) => (
  <div className="mt-16 border-t border-white/[0.06]">
    {/* Tab bar */}
    <div className="flex border-b border-white/[0.06]" role="tablist" aria-label="Product information">
      {TABS.map((tab) => (
        <button
          key={tab}
          id={`tab-${tab.toLowerCase()}`}
          role="tab"
          aria-selected={activeTab === tab}
          aria-controls={`panel-${tab.toLowerCase()}`}
          onClick={() => onChange(tab)}
          className={`px-6 py-4 text-xs tracking-[0.2em] uppercase font-semibold transition-colors border-b-2 -mb-px ${
            activeTab === tab ? 'text-white border-white' : 'text-white/50 border-transparent hover:text-white/60'
          }`}
        >
          {tab} {tab === 'Reviews' && `(${DEMO_REVIEWS.length})`}
        </button>
      ))}
    </div>

    {/* Tab content */}
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        id={`panel-${activeTab.toLowerCase()}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab.toLowerCase()}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25 }}
        className="py-10"
      >
        {activeTab === 'Description' && (
          <div className="max-w-2xl">
            <p className="text-white/50 text-sm leading-relaxed mb-6">{product.description}</p>
            {product.features?.length > 0 && (
              <ul className="space-y-3">
                {product.features.map((f: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-white/50 text-sm">
                    <span className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0 mt-2" />
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activeTab === 'Specifications' && (
          <div className="max-w-lg">
            <div className="space-y-px bg-white/[0.04]">
              {[
                ['Brand',            product.brand],
                ['Reference',        `REF-${product.id}`],
                ['Case Material',    'Stainless Steel 316L'],
                ['Case Diameter',    `${selectedSize || 40}mm`],
                ['Case Thickness',   '10.5mm'],
                ['Movement',         'Swiss Automatic'],
                ['Power Reserve',    '42 hours'],
                ['Water Resistance', '50m / 5 ATM'],
                ['Crystal',          'Sapphire, anti-reflective'],
                ['Strap',            selectedColor || 'Black Leather'],
                ['Clasp',            'Deployant buckle'],
                ['Warranty',         '2 Years international'],
                ['Condition',        product.isNew ? 'New with box & papers' : 'Pre-owned, excellent'],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#0a0a0a] flex items-center justify-between px-5 py-3.5">
                  <span className="text-white/50 text-xs tracking-wide">{label}</span>
                  <span className="text-white/70 text-xs font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'Reviews' && <ReviewsSection rating={product.rating} />}
      </motion.div>
    </AnimatePresence>
  </div>
);
