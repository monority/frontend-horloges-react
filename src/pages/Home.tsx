import { useNavigate } from 'react-router-dom';
import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { useFeaturedProducts } from '../hooks/useProducts';
import { useCategories } from '../hooks/useCategories';
import { Hero } from '../components/ui/Hero';
import { ProductCard } from '../components/ui/ProductCard';
import PageMeta from '../components/ui/PageMeta';
import { ProductGridSkeleton, CategoryGridSkeleton } from '../components/ui/Skeleton';
import { Reveal, RevealGroup, RevealItem } from '../components/ui/Reveal';
import { Stars } from '../components/ui/Stars';
import useImageFallback from '../hooks/useImageFallback';
import { OrganizationJsonLd } from '../components/ui/JsonLd';
import { Counter } from './home/Counter';
import { Marquee } from './home/Marquee';
import { ParallaxSection } from './home/ParallaxSection';
import { SectionHeading } from './home/SectionHeading';

const FEATURES = [
  { num: '01', title: 'Free Express Shipping', desc: 'Every order delivered within 24–48 hours, fully insured and free over $200.' },
  { num: '02', title: 'Authenticity Guaranteed', desc: 'Every timepiece verified by our expert horologists. Zero counterfeits, ever.' },
  { num: '03', title: 'Easy Returns', desc: '30-day hassle-free returns. No questions asked.' },
  { num: '04', title: 'Exclusive Drops', desc: 'Early access to limited editions and rare references before anyone else.' },
];

const TESTIMONIALS = [
  { name: 'Alexandre M.', role: 'Watch Collector', text: 'Best curated selection of authentic timepieces I\'ve found. Fast shipping and impeccable packaging.', rating: 5 },
  { name: 'Sophie L.', role: 'Luxury Enthusiast', text: 'The Longines arrived in perfect condition. Exactly as described. Will definitely order again.', rating: 5 },
  { name: 'James C.', role: 'Horology Enthusiast', text: 'Rare references at fair prices. The authentication process gives me complete confidence.', rating: 5 },
];

const MARQUEE_ITEMS = ['HORLOGÉ', 'LUXURY TIMEPIECES', 'SS 2026', 'EXCLUSIVE DROPS', 'FREE SHIPPING', 'AUTHENTICATED'];

const Home = () => {
  const navigate = useNavigate();
  const { products: featuredProducts, loading: productsLoading, error: productsError } = useFeaturedProducts();
  const { categories, loading: categoriesLoading, error: categoriesError } = useCategories();
  const [subscribed, setSubscribed] = useState(false);
  const goShop = useCallback(() => navigate('/shop'), [navigate]);
  const goNew = useCallback(() => navigate('/shop/new'), [navigate]);
  const handleImgError = useImageFallback();

  return (
    <div className="relative bg-[#0a0a0a]">
      <PageMeta
        description="Curated luxury timepieces for the modern collector. Shop exclusive watch drops at HORLOGÉ — authenticated, insured, delivered."
        canonical="/"
      />
      <OrganizationJsonLd />
      <Hero onPrimaryClick={goShop} onSecondaryClick={goNew} />

      {/* ── Marquee ───────────────────────────────────────────────────────── */}
      <Marquee items={MARQUEE_ITEMS} speed={25} />

      {/* ── Animated stats strip ──────────────────────────────────────────── */}
      <section className="border-b border-white/[0.06] bg-[#0a0a0a]" aria-label="Key figures">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.04]">
            {[
              { value: 500, suffix: '+', label: 'Brands' },
              { value: 12000, suffix: '+', label: 'Collectors' },
              { value: 98, suffix: '%', label: 'Satisfaction' },
              { value: 24, suffix: 'h', label: 'Avg. Delivery' },
            ].map(({ value, suffix, label }) => (
              <Reveal key={label}>
                <div className="bg-[#0a0a0a] px-8 py-10 text-center">
                  <p className="text-white text-3xl font-bold mb-1 font-display">
                    <Counter value={value} suffix={suffix} />
                  </p>
                  <p className="text-white/50 text-[10px] tracking-[0.25em] uppercase">{label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ─────────────────────────────────────────────── */}
      <section className="content-section py-24 md:py-32 bg-[#0a0a0a]" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading
            label="Curated Selection"
            title="Featured Timepieces"
            titleId="featured-title"
            action={{ label: 'View All', onClick: goShop }}
          />

          {productsLoading ? (
            <ProductGridSkeleton count={8} />
          ) : productsError ? (
            <p className="text-white/50 text-center py-12" role="alert">Error loading products</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
              {featuredProducts.slice(0, 8).map((product) => (
                <div key={product.id} className="bg-[#0a0a0a]">
                  <ProductCard product={product} dark />
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 sm:hidden">
            <button onClick={goShop} className="w-full py-4 border border-white/10 text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white hover:border-white/30 transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* ── Marquee reversed ──────────────────────────────────────────────── */}
      <Marquee items={['MENS WATCHES', 'WOMENS WATCHES', 'ROLEX', 'LONGINES', 'FOSSIL', 'MICHAEL KORS', 'LUXURY']} speed={20} reverse />

      {/* ── Most Wanted ───────────────────────────────────────────────────── */}
      <section className="content-section py-24 md:py-32 bg-[#0d0d0d]" aria-labelledby="most-wanted-title">
        <div className="container">
          <SectionHeading
            label="Top Rated"
            title="Most Wanted"
            titleId="most-wanted-title"
            action={{ label: 'View All', onClick: goShop }}
          />

          {productsLoading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
              {[...featuredProducts]
                .sort((a, b) => (b.rating || 0) - (a.rating || 0))
                .slice(0, 4)
                .map((product) => (
                  <div key={product.id} className="bg-[#0d0d0d]">
                    <ProductCard product={product} dark />
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Categories ────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#0d0d0d]" aria-labelledby="categories-title">
        <div className="container">
          <SectionHeading
            label="Browse"
            title="Shop by Category"
            titleId="categories-title"
          />

          {categoriesLoading ? (
            <CategoryGridSkeleton count={4} />
          ) : categoriesError ? (
            <p className="text-white/50 text-center py-12" role="alert">Error loading categories</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
              {categories.map((category, i) => (
                <motion.button
                  key={category.id}
                  className="group relative overflow-hidden bg-[#0d0d0d] aspect-[3/4] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  onClick={() => navigate(`/shop/${category.slug}`)}
                                    initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <motion.img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                    loading="lazy"
                    onError={handleImgError}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/50 text-[10px] tracking-[0.25em] uppercase mb-1">{category.count} Products</p>
                    <h3 className="text-white text-2xl font-black font-display">
                      {category.name}
                    </h3>
                    <motion.div
                      className="flex items-center gap-2 mt-3 text-white/50 text-xs tracking-widest uppercase overflow-hidden"
                      initial={{ width: 0, opacity: 0 }}
                      whileHover={{ width: 'auto', opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      Shop Now →
                    </motion.div>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Full-width parallax banner ─────────────────────────────────────── */}
      <ParallaxSection className="h-[40vh] md:h-[55vh]">
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #111 0%, #1a1a1a 50%, #0a0a0a 100%)',
            minHeight: '55vh',
          }}
        >
          <Reveal className="text-center px-6">
            <p className="text-white/50 text-[11px] tracking-[0.3em] uppercase mb-4">The HORLOGÉ Promise</p>
            <h2 className="text-white max-w-3xl mx-auto leading-tight font-display" style={{ fontSize: 'clamp(2rem, 6vw, 5rem)' }}>
              Every second counts.<br />
              <em className="text-white/50 not-italic">Make it yours.</em>
            </h2>
            <motion.button
              onClick={goShop}
              className="mt-10 px-8 py-4 bg-white text-[#0a0a0a] text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/90 transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Collection
            </motion.button>
          </Reveal>
        </div>
      </ParallaxSection>

      {/* ── Why Us ────────────────────────────────────────────────────────── */}
      <section className="content-section py-24 md:py-32 bg-[#0a0a0a] border-t border-white/[0.04]" aria-labelledby="features-title">
        <div className="container">
          <SectionHeading
            label="Why HORLOGÉ"
            title="Built Different"
            titleId="features-title"
          />

          <RevealGroup className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]" stagger={0.08}>
            {FEATURES.map((f) => (
              <RevealItem key={f.num}>
                <motion.div
                  className="bg-[#0a0a0a] p-8 h-full"
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Large decorative numeral — 48px passes the 3:1 large-text threshold */}
                  <p className="text-white/35 text-5xl font-black mb-6 font-display" aria-hidden="true">{f.num}</p>
                  <h3 className="text-white text-base font-semibold mb-3">{f.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────────── */}
      <section className="content-section py-24 md:py-32 bg-[#0d0d0d]" aria-labelledby="testimonials-title">
        <div className="container">
          <SectionHeading
            label="Social Proof"
            title="What They Say"
            titleId="testimonials-title"
          />

          <RevealGroup className="grid md:grid-cols-3 gap-px bg-white/[0.04]" stagger={0.1}>
            {TESTIMONIALS.map((t) => (
              <RevealItem key={t.name}>
                <div className="bg-[#0d0d0d] p-8 flex flex-col gap-6 h-full">
                  <Stars rating={t.rating} className="text-white/50" />
                  <p className="text-white/50 text-sm leading-relaxed flex-1">"{t.text}"</p>
                  <div className="border-t border-white/[0.06] pt-4">
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-white/50 text-xs tracking-widest uppercase mt-0.5">{t.role}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── Newsletter ────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="newsletter-title">
        <div className="container">
          <Reveal className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="w-6 h-px bg-black/30" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-[0.25em] uppercase text-black/60">Stay in the loop</span>
              <span className="w-6 h-px bg-black/30" aria-hidden="true" />
            </div>
            <h2
              id="newsletter-title"
              className="text-[#0a0a0a] mb-4 leading-tight font-display"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              Join the Inner Circle
            </h2>
            <p className="text-black/60 text-sm leading-relaxed mb-10 max-w-md mx-auto">
              Get early access to exclusive drops, special offers, and members-only deals.
            </p>
            <form
              className="flex gap-0 max-w-md mx-auto border border-black/10"
              onSubmit={(e) => {
                e.preventDefault();
                // Demo only — no newsletter backend
                setSubscribed(true);
              }}
              aria-label="Newsletter subscription"
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-4 text-sm bg-transparent text-[#0a0a0a] placeholder:text-black/60 focus:outline-none"
                autoComplete="email"
                aria-label="Email address"
                required
              />
              <motion.button
                type="submit"
                className="px-6 py-4 bg-[#0a0a0a] text-white text-xs font-bold tracking-[0.2em] uppercase whitespace-nowrap"
                whileHover={{ backgroundColor: '#1a1a1a' }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe
              </motion.button>
            </form>
            {subscribed ? (
              <p role="status" className="text-sm text-black/80 mt-4 tracking-wide font-medium">
                ✓ You're on the list — welcome to the Inner Circle.
              </p>
            ) : (
              <p className="text-xs text-black/60 mt-4 tracking-wide">No spam. Unsubscribe anytime.</p>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Home;
