import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, variant = 'catalog' }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const isSaved = wishlist.includes(product.id);

  return (
    <article className="group flex flex-col bg-white">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f2f2f2]">
        <Link to={`/product/${product.id}`} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs transition-all cursor-pointer ${
            isSaved ? 'text-[#8a286d]' : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {product.originalPrice && (
          <span className="absolute top-2.5 left-2.5 rounded-sm bg-[#df4343] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            Sale
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col pt-3">
        <div className="flex items-start justify-between gap-2">
          <Link
            to={`/product/${product.id}`}
            className="text-sm font-semibold text-neutral-900 hover:text-[#8a286d] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <div className="shrink-0 text-right">
            <span className="text-sm font-semibold text-neutral-900">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="ml-1.5 text-xs text-neutral-400 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>

        <p className="mt-1 text-xs text-neutral-500 line-clamp-2">
          {product.shortDesc}
        </p>

        {/* Action Button matching catalog / similar products style */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          {variant === 'catalog' ? (
            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              disabled={!product.inStock}
              className={`w-full rounded-sm border py-2 text-xs font-medium transition-colors cursor-pointer ${
                product.inStock
                  ? 'border-neutral-300 bg-white text-neutral-800 hover:border-[#8a286d] hover:bg-[#8a286d] hover:text-white'
                  : 'border-neutral-200 bg-neutral-100 text-neutral-400 cursor-not-allowed'
              }`}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
          ) : (
            <Link
              to={`/product/${product.id}`}
              className="inline-flex items-center text-xs font-medium text-[#8a286d] hover:underline"
            >
              See More &rsaquo;
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
