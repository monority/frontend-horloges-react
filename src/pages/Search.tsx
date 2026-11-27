import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSearchProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ui/ProductCard';
import PageMeta from '../components/ui/PageMeta';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import { SearchIcon, CloseIcon } from '../components/ui/icons';
import { sortProducts, inPriceRange, type SortKey } from '../utils/sortFilter';
import { DEBOUNCE_MS } from '../config/constants';
import type { Product } from '../types';

const PRICE_RANGES = [
  { value: 'all',      label: 'All Prices',    min: 0,    max: Infinity },
  { value: 'under50',  label: 'Under $50',     min: 0,    max: 50 },
  { value: '50to100',  label: '$50–$100',      min: 50,   max: 100 },
  { value: '100to200', label: '$100–$200',     min: 100,  max: 200 },
  { value: 'over200',  label: 'Over $200',     min: 200,  max: Infinity },
];

const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: 'relevance',  label: 'Relevance' },
  { value: 'price-low',  label: 'Price ↑' },
  { value: 'price-high', label: 'Price ↓' },
  { value: 'newest',     label: 'Newest' },
  { value: 'rating',     label: 'Top Rated' },
];

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
];

interface DarkSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
  label: string;
}

const DarkSelect = ({ value, onChange, options, label }: DarkSelectProps) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="bg-transparent text-white/50 text-[11px] tracking-[0.15em] uppercase focus:outline-none cursor-pointer hover:text-white transition-colors border border-white/10 px-3 py-2"
    aria-label={label}
  >
    {options.map((o) => (
      <option key={o.value} value={o.value} className="bg-[#0a0a0a] text-white">{o.label}</option>
    ))}
  </select>
);

const Search = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query,          setQuery]      = useState(searchParams.get('q') || '');
  const [category,       setCategory]   = useState(searchParams.get('cat') || 'all');
  const [priceRange,     setPriceRange] = useState(searchParams.get('price') || 'all');
  const [sortBy,         setSortBy]     = useState<SortKey>((searchParams.get('sort') as SortKey) || 'relevance');
  const [debouncedQuery, setDebounced]  = useState(searchParams.get('q') || '');

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const params: Record<string, string> = {};
    if (query)              params.q     = query;
    if (category !== 'all') params.cat   = category;
    if (priceRange !== 'all') params.price = priceRange;
    if (sortBy !== 'relevance') params.sort = sortBy;
    setSearchParams(params, { replace: true });
  }, [query, category, priceRange, sortBy, setSearchParams]);

  const { products, loading, error } = useSearchProducts(debouncedQuery);

  const results = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.value === priceRange) ?? PRICE_RANGES[0];
    const filtered = products.filter((p: Product) => {
      if (category !== 'all' && p.category !== category) return false;
      return inPriceRange(p, range.min, range.max);
    });
    return sortProducts(filtered, sortBy);
  }, [products, category, priceRange, sortBy]);

  const handleClear = useCallback(() => {
    setQuery(''); setCategory('all'); setPriceRange('all'); setSortBy('relevance');
  }, []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <PageMeta title={debouncedQuery ? `"${debouncedQuery}"` : 'Search'} description="Search our collection of luxury timepieces — filter by brand, movement, and price." canonical="/search" />

      {/* Header */}
      <div className="border-b border-white/[0.06] py-16">
        <div className="container">
          <h1 className="text-white/50 text-[11px] tracking-[0.25em] uppercase mb-6 font-normal">Search</h1>
          <form onSubmit={(e) => e.preventDefault()} role="search" aria-label="Product search">
            <div className="flex items-center gap-4 border-b border-white/20 pb-4 max-w-2xl">
              <SearchIcon size={18} className="text-white/50 flex-shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by brand, style, color..."
                className="flex-1 bg-transparent text-white placeholder:text-white/50 text-xl focus:outline-none"
                autoComplete="off"
                autoFocus
                aria-label="Search products"
              />
              {query && (
                <button type="button" onClick={handleClear} className="text-white/50 hover:text-white transition-colors" aria-label="Clear">
                  <CloseIcon size={16} />
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="container py-8">
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-white/[0.06]">
          <span className="text-white/50 text-xs tracking-widest uppercase" role="status" aria-live="polite">
            {loading ? 'Searching…' : `${results.length} result${results.length !== 1 ? 's' : ''}`}
          </span>
          <div className="flex gap-3 flex-wrap">
            <DarkSelect value={category}   onChange={setCategory}   options={CATEGORY_OPTIONS} label="Category" />
            <DarkSelect value={priceRange} onChange={setPriceRange} options={PRICE_RANGES}     label="Price range" />
            <DarkSelect value={sortBy}     onChange={(v) => setSortBy(v as SortKey)} options={SORT_OPTIONS} label="Sort by" />
          </div>
        </div>

        {loading ? (
          <ProductGridSkeleton count={8} />
        ) : error ? (
          <p className="text-white/50 text-center py-16" role="alert">Something went wrong</p>
        ) : results.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-white/50 text-sm tracking-widest uppercase mb-6">
              {debouncedQuery ? `No results for "${debouncedQuery}"` : 'Start typing to search'}
            </p>
            {debouncedQuery && (
              <button className="text-white text-xs tracking-[0.2em] uppercase border-b border-white/20 pb-0.5 hover:border-white transition-colors" onClick={() => navigate('/shop')}>
                Browse All Products
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
            {results.map((product) => (
              <div key={product.id} className="bg-[#0a0a0a]">
                <ProductCard product={product} dark />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
