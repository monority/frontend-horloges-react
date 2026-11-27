import { memo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store';
import { formatPrice } from '../../utils/format';
import useImageFallback from '../../hooks/useImageFallback';
import { HeartIcon } from './icons';
import { Stars } from './Stars';
import { DEFAULT_RATING } from '../../config/constants';
import type { Product as ProductType } from '../../types';

interface ProductCardProps {
  product: ProductType;
  showAddToCart?: boolean;
  dark?: boolean;
}

const ProductCard = memo(({ product, showAddToCart = true, dark = false }: ProductCardProps) => {
  const navigate = useNavigate();
  // Scalar selectors — a cart/favorite change elsewhere must not re-render every card
  const addToCart = useAppStore((s) => s.addToCart);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const handleImgError = useImageFallback();

  const { id, name, brand, price, originalPrice, image, isNew, discount, rating = DEFAULT_RATING, movement } = product;
  const isFav = useAppStore((s) => s.user.favorites?.some((f) => f.id === id) ?? false);

  const handleAddToCart = useCallback(() => {
    addToCart({ ...product, size: 40, color: 'Black Leather', quantity: 1 });
  }, [product, addToCart]);

  const handleFavorite = useCallback(() => {
    toggleFavorite(product);
  }, [product, toggleFavorite]);

  const handleClick = useCallback(() => navigate(`/product/${id}`), [id, navigate]);

  return (
    <article className={`product-card-root group ${dark ? 'bg-[#0a0a0a]' : 'card'}`}>
      {/* Image */}
      <div className="relative overflow-hidden">
        <button
          onClick={handleClick}
          className="block w-full cursor-pointer"
          aria-label={`View ${name} by ${brand} — ${formatPrice(price)}`}
        >
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            width={400}
            height={400}
            onError={handleImgError}
            className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        {/* Quick add — CSS only, revealed on hover AND keyboard focus */}
        {showAddToCart && (
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
            <button
              className="px-5 py-2.5 bg-white text-[#0a0a0a] text-xs font-bold tracking-[0.2em] uppercase translate-y-3 group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 pointer-events-auto"
              onClick={handleAddToCart}
              aria-label={`Add ${name} to cart`}
            >
              Add to Cart
            </button>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {isNew && (
            <span className="text-[9px] tracking-[0.2em] uppercase font-bold bg-white text-[#0a0a0a] px-2 py-0.5">New</span>
          )}
          {(discount ?? 0) > 0 && (
            <span className="text-[9px] tracking-[0.2em] uppercase font-bold bg-accent text-white px-2 py-0.5">-{discount}%</span>
          )}
        </div>

        {/* Wishlist — sibling overlay, not nested in the view button */}
        <button
          onClick={handleFavorite}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center transition-all duration-200 ${
            isFav
              ? 'text-white bg-accent/80'
              : dark
                ? 'text-white/50 bg-white/5 hover:text-white hover:bg-white/10'
                : 'text-black/60 bg-white/80 hover:text-black hover:bg-white'
          }`}
          aria-label={isFav ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
          aria-pressed={isFav}
        >
          <HeartIcon filled={isFav} />
        </button>
      </div>

      {/* Info */}
      <button onClick={handleClick} className="block w-full text-left p-4 cursor-pointer">
        <p className={`text-[10px] tracking-[0.2em] uppercase font-medium mb-1 ${dark ? 'text-white/50' : 'text-black/60'}`}>
          {brand}
        </p>
        <h3 className={`text-sm font-semibold line-clamp-1 ${dark ? 'text-white' : 'text-[#0a0a0a]'}`}>
          {name}
        </h3>
        {movement && (
          <p className={`text-[10px] tracking-widest uppercase mt-0.5 ${dark ? 'text-white/50' : 'text-black/60'}`}>
            {movement}
          </p>
        )}

        <div className="flex items-center gap-1.5 mt-2" role="img" aria-label={`Rated ${rating} out of 5`}>
          <Stars rating={rating} />
          <span className={`text-[10px] ${dark ? 'text-white/50' : 'text-black/60'}`}>({rating})</span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className={`font-bold text-sm ${dark ? 'text-white' : 'text-[#0a0a0a]'}`}>
            {formatPrice(price)}
          </span>
          {originalPrice && (
            <span className={`text-xs line-through ${dark ? 'text-white/50' : 'text-black/60'}`}>
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>
      </button>
    </article>
  );
});

ProductCard.displayName = 'ProductCard';
export { ProductCard };
export default ProductCard;
