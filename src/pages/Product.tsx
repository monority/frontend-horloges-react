import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProduct, useFeaturedProducts } from '../hooks/useProducts';
import { useCart, useFavorites } from '../store';
import PageMeta from '../components/ui/PageMeta';
import { ProductDetailSkeleton } from '../components/ui/Skeleton';
import { ProductCard } from '../components/ui/ProductCard';
import { HeartIcon, ArrowRightIcon } from '../components/ui/icons';
import { Stars } from '../components/ui/Stars';
import { formatPrice } from '../utils/format';
import useImageFallback from '../hooks/useImageFallback';
import { motion } from 'framer-motion';
import { Reveal } from '../components/ui/Reveal';
import { ProductJsonLd, BreadcrumbJsonLd } from '../components/ui/JsonLd';
import { DEFAULT_RATING, FREE_SHIPPING_THRESHOLD } from '../config/constants';
import { ZoomImage } from './product/ZoomImage';
import { ProductTabs, type ProductTab } from './product/ProductTabs';
import { DEMO_REVIEWS } from '../data/demoReviews';

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id ? Number(id) : undefined);
  const { products: related } = useFeaturedProducts();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const handleImgError = useImageFallback();

  const [selectedSize,  setSelectedSize]  = useState<number | string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity,      setQuantity]      = useState(1);
  const [mainImage,     setMainImage]     = useState<string | null>(null);
  const [added,         setAdded]         = useState(false);
  const [activeTab,     setActiveTab]     = useState<ProductTab>('Description');

  useEffect(() => {
    if (product) {
      setMainImage(product.images?.[0] || product.image);
      setSelectedSize(product.sizes?.[0] ?? null);
      setSelectedColor(product.colors?.[0] ?? null);
      setActiveTab('Description');
    }
  }, [product]);

  const handleAddToCart = useCallback(() => {
    if (!product || !selectedSize) return;
    addToCart({
      ...product,
      image: mainImage || product.image,
      size: selectedSize,
      color: selectedColor ?? 'Default',
      quantity,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }, [product, selectedSize, selectedColor, mainImage, quantity, addToCart]);

  if (loading) return <div className="bg-[#0a0a0a] min-h-screen"><ProductDetailSkeleton /></div>;

  if (error || !product) return (
    <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-white/50 text-sm tracking-widest uppercase mb-6">Product not found</p>
        <button className="text-white text-xs tracking-[0.2em] uppercase border-b border-white/20 pb-0.5 hover:border-white transition-colors" onClick={() => navigate('/shop')}>
          Back to Shop
        </button>
      </div>
    </div>
  );

  const relatedProducts = related.filter((p) => p.id !== product.id).slice(0, 4);
  const rating = product.rating || DEFAULT_RATING;

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <PageMeta
        title={product.name}
        description={`${product.brand} ${product.name} — ${product.description?.slice(0, 150)}`}
        image={product.image}
        canonical={`/product/${product.id}`}
      />
      <ProductJsonLd
        id={product.id}
        name={product.name}
        brand={product.brand}
        description={product.description}
        image={product.image}
        images={product.images}
        price={product.price}
        originalPrice={product.originalPrice}
        rating={product.rating}
        reviewCount={product.reviews || DEMO_REVIEWS.length}
        stock={product.stock}
        isNew={product.isNew}
        movement={product.movement}
      />
      <BreadcrumbJsonLd items={[
        { name: 'Home', path: '/' },
        { name: 'Shop', path: '/shop' },
        { name: product.name, path: `/product/${product.id}` },
      ]} />

      {/* Breadcrumb */}
      <div className="border-b border-white/[0.06]">
        <div className="container py-4">
          <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase">
            <Link to="/" className="text-white/50 hover:text-white transition-colors">Home</Link>
            <span className="text-white/10">/</span>
            <Link to="/shop" className="text-white/50 hover:text-white transition-colors">Shop</Link>
            <span className="text-white/10">/</span>
            <span className="text-white/50 truncate max-w-[200px]">{product.name}</span>
          </div>
        </div>
      </div>

      {/* ── Main product section ─────────────────────────────────────────── */}
      <div className="container py-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* Images */}
          <div>
            <ZoomImage src={mainImage!} alt={product.name} onError={handleImgError} />
            {product.images?.length > 1 && (
              <div className="flex gap-2 mt-3">
                {product.images.map((img: string, i: number) => (
                  <motion.button
                    key={i}
                    onClick={() => setMainImage(img)}
                    aria-current={mainImage === img ? 'true' : undefined}
                    aria-label={`Show image ${i + 1}`}
                    className={`w-16 h-16 overflow-hidden flex-shrink-0 transition-all ${mainImage === img ? 'ring-1 ring-white' : 'ring-1 ring-white/10 opacity-40 hover:opacity-80'}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" loading="lazy" onError={handleImgError} />
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Badges */}
            <div className="flex items-center gap-2 mb-4">
              {product.isNew && (
                <span className="text-[10px] tracking-[0.2em] uppercase text-white/60 border border-white/15 px-2 py-0.5">New In</span>
              )}
              {product.stock <= 5 && product.stock > 0 && (
                <span className="text-[10px] tracking-[0.2em] uppercase text-accent border border-accent/30 px-2 py-0.5">
                  Only {product.stock} left
                </span>
              )}
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/50 border border-white/10 px-2 py-0.5 flex items-center gap-1">
                <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor" className="text-white/50"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Authenticated
              </span>
            </div>

            <p className="text-white/50 text-[11px] tracking-[0.25em] uppercase mb-2">{product.brand}</p>
            <h1 className="text-white mb-4 leading-tight font-display" style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <Stars rating={rating} size={13} className="text-white/50" />
              <button
                onClick={() => setActiveTab('Reviews')}
                className="text-white/50 text-xs hover:text-white transition-colors"
              >
                {rating} · {DEMO_REVIEWS.length} reviews
              </button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-6 pb-6 border-b border-white/[0.06]">
              <span className="text-white text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.originalPrice && <span className="text-white/50 text-lg line-through">{formatPrice(product.originalPrice)}</span>}
              {product.discount > 0 && (
                <span className="text-[10px] font-bold text-white bg-accent px-2 py-1 tracking-widest">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Color */}
            {product.colors?.length > 0 && (
              <div className="mb-5">
                <p className="text-white/50 text-[11px] tracking-[0.2em] uppercase mb-3">
                  Strap — <span className="text-white/60">{selectedColor}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.colors.map((color: string) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                      aria-pressed={selectedColor === color}
                      className={`px-3 py-1.5 text-xs transition-all ${
                        selectedColor === color
                          ? 'bg-white text-[#0a0a0a] font-semibold'
                          : 'border border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size (case size) */}
            {product.sizes?.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-white/50 text-[11px] tracking-[0.2em] uppercase">Case Diameter</p>
                  <Link to="/help/size-guide" className="text-white/50 text-[10px] tracking-widest uppercase hover:text-white transition-colors border-b border-transparent hover:border-white/20">
                    Size Guide
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                      aria-label={`Case diameter ${size} millimetres`}
                      className={`px-4 py-2.5 text-xs font-medium transition-all ${
                        selectedSize === size
                          ? 'bg-white text-[#0a0a0a]'
                          : 'border border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {size}mm
                    </button>
                  ))}
                </div>
                <p className="text-white/50 text-[10px] mt-2">
                  {selectedSize === 36 ? 'Small — ideal for wrists under 16cm' :
                   selectedSize === 38 ? 'Classic — suits most wrists' :
                   selectedSize === 40 ? 'Mid-size — most popular' :
                   selectedSize === 42 ? 'Large — bold presence' :
                   'Oversized — statement piece'}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <div className="flex items-center border border-white/10">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-11 h-11 text-white/50 hover:text-white transition-colors text-lg">−</button>
                <span className="w-10 text-center text-white text-sm">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-11 h-11 text-white/50 hover:text-white transition-colors text-lg">+</button>
              </div>

              <motion.button
                onClick={handleAddToCart}
                disabled={added}
                className={`flex-1 h-11 text-xs font-bold tracking-[0.2em] uppercase transition-all ${
                  added ? 'bg-white/20 text-white' : 'bg-white text-[#0a0a0a] hover:bg-white/90'
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {added ? '✓ Added to Cart' : `Add to Cart — ${formatPrice(product.price * quantity)}`}
              </motion.button>

              <button
                onClick={() => toggleFavorite(product)}
                aria-label={isFavorite(product?.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isFavorite(product?.id)}
                className={`w-11 h-11 border flex items-center justify-center transition-all ${
                  isFavorite(product?.id) ? 'border-white/40 text-white bg-white/5' : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                }`}
              >
                <HeartIcon size={17} filled={isFavorite(product?.id)} />
              </button>
            </div>

            {/* Trust row */}
            <div className="mt-6 pt-6 border-t border-white/[0.06] grid grid-cols-3 gap-4">
              {[
                ['Free Shipping', `Over $${FREE_SHIPPING_THRESHOLD}`],
                ['30-Day Returns', 'No questions'],
                ['Authenticated', 'By experts'],
              ].map(([title, sub]) => (
                <div key={title} className="text-center">
                  <p className="text-white/50 text-xs font-medium">{title}</p>
                  <p className="text-white/50 text-[10px] mt-0.5">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Tabs: Description / Specs / Reviews ─────────────────────────── */}
        <ProductTabs
          product={product}
          selectedSize={selectedSize}
          selectedColor={selectedColor}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {/* ── You May Also Like ────────────────────────────────────────────── */}
        {relatedProducts.length > 0 && (
          <Reveal>
            <section className="mt-8 pt-12 border-t border-white/[0.06]" aria-labelledby="related-title">
              <div className="flex items-end justify-between mb-10">
                <div>
                  <p className="text-white/50 text-[11px] tracking-[0.25em] uppercase mb-2">Discover More</p>
                  <h2
                    id="related-title"
                    className="text-white leading-tight font-display"
                    style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
                  >
                    You May Also Like
                  </h2>
                </div>
                <button
                  onClick={() => navigate('/shop')}
                  className="hidden sm:flex items-center gap-2 text-white/50 text-xs tracking-[0.2em] uppercase hover:text-white transition-colors border-b border-transparent hover:border-white/30 pb-0.5"
                >
                  View All
                  <ArrowRightIcon size={12} />
                </button>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
                {relatedProducts.map((p) => (
                  <div key={p.id} className="bg-[#0a0a0a]">
                    <ProductCard product={p} dark />
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}
      </div>
    </div>
  );
};

export default Product;
