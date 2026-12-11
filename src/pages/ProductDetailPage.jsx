import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, Heart, Plus, Minus, Truck, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

const TABS = ['Description', 'Dimensions', 'Reviews'];

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const { addToCart, wishlist, toggleWishlist, setCartOpen } = useStore();

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('Description');

  useEffect(() => {
    setActiveImage(product.image);
    setSelectedColor(product.colors?.[0]?.name || 'Standard');
    setQuantity(1);
    setActiveTab('Description');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const isSaved = wishlist.includes(product.id);

  // Choose 3 similar products (prefer same category, fallback to others)
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const similarProducts = [...sameCategory, ...others].slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
    setCartOpen(true);
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <Link to="/" className="hover:text-neutral-900">
            Home
          </Link>
          <span>&rsaquo;</span>
          <Link to="/living-room" className="hover:text-neutral-900">
            Living Room
          </Link>
          <span>&rsaquo;</span>
          <Link
            to={`/living-room/category?category=${product.category}`}
            className="hover:text-neutral-900"
          >
            {product.categoryLabel}
          </Link>
          <span>&rsaquo;</span>
          <span className="font-medium text-neutral-900">{product.name}</span>
        </nav>

        {/* Main 2-Column Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden bg-[#f4f4f4]">
              <img
                src={activeImage}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover transition-all duration-300"
              />
            </div>

            {product.gallery && product.gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`overflow-hidden border-2 bg-neutral-100 transition-all cursor-pointer ${
                      activeImage === imgUrl
                        ? 'border-[#8a286d]'
                        : 'border-transparent hover:border-neutral-300'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Actions */}
          <div className="lg:col-span-5">
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <h1 className="text-xl font-bold text-neutral-900 sm:text-2xl">
                  {product.name}
                </h1>
                <p className="mt-1 text-xs text-neutral-500">
                  {product.categoryLabel} &middot; {product.material}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xl font-bold text-neutral-900">${product.price}</p>
                {product.originalPrice && (
                  <p className="text-xs text-neutral-400 line-through">
                    ${product.originalPrice}
                  </p>
                )}
              </div>
            </div>

            {/* Rating & Availability */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-[#f5b942]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3.5 w-3.5 ${
                        i < Math.round(product.rating)
                          ? 'fill-current'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-medium text-neutral-600">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  product.inStock
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-neutral-100 text-neutral-500'
                }`}
              >
                {product.inStock ? 'In Stock' : 'Made to Order'}
              </span>
            </div>

            {/* Color Swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-semibold text-neutral-700">
                  Finish:{' '}
                  <span className="font-normal text-neutral-500">{selectedColor}</span>
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      title={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select color ${color.name}`}
                      className={`h-7 w-7 rounded-full border-2 transition-transform cursor-pointer ${
                        selectedColor === color.name
                          ? 'scale-110 border-[#8a286d] ring-2 ring-[#8a286d]/25'
                          : 'border-neutral-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Add to Cart */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex h-11 items-center rounded-sm border border-neutral-300">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 text-neutral-600 hover:text-neutral-900 cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3 text-neutral-600 hover:text-neutral-900 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`h-11 flex-1 rounded-sm text-xs font-semibold uppercase tracking-wider text-white transition-colors cursor-pointer ${
                  product.inStock
                    ? 'bg-[#8a286d] hover:bg-[#731f5a]'
                    : 'bg-neutral-400 cursor-not-allowed'
                }`}
              >
                {product.inStock ? 'Add to Cart' : 'Currently Unavailable'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Save to wishlist"
                className={`flex h-11 w-11 items-center justify-center rounded-sm border transition-colors cursor-pointer ${
                  isSaved
                    ? 'border-[#8a286d] bg-[#8a286d]/5 text-[#8a286d]'
                    : 'border-neutral-300 text-neutral-600 hover:border-neutral-900'
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-sm bg-neutral-50 p-3 text-[11px] text-neutral-600">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#8a286d] shrink-0" />
                <span>Free delivery over $500</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#8a286d] shrink-0" />
                <span>5-year frame warranty</span>
              </div>
            </div>

            {/* Interactive Tabs: Description | Dimensions | Reviews */}
            <div className="mt-8">
              <div className="flex border-b border-neutral-200 gap-6">
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`pb-2.5 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                      activeTab === tab
                        ? 'border-b-2 border-[#8a286d] text-neutral-900'
                        : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="pt-4 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                {activeTab === 'Description' && (
                  <div className="space-y-2.5">
                    <p>{product.description}</p>
                    <p className="text-neutral-500">
                      Crafted with kiln-dried hardwood joinery and sustainably sourced
                      upholstery materials for everyday durability.
                    </p>
                  </div>
                )}

                {activeTab === 'Dimensions' && (
                  <dl className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
                    {Object.entries(product.dimensions).map(([key, val]) => (
                      <div key={key} className="flex justify-between border-b border-neutral-100 pb-1.5">
                        <dt className="capitalize text-neutral-500">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </dt>
                        <dd className="font-semibold text-neutral-900">{val}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeTab === 'Reviews' && (
                  <div className="space-y-4">
                    {product.reviews && product.reviews.length > 0 ? (
                      product.reviews.map((rev, i) => (
                        <div key={i} className="border-b border-neutral-100 pb-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-neutral-900">
                              {rev.author}
                            </span>
                            <span className="text-[11px] text-neutral-400">
                              {rev.date}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-neutral-600">{rev.comment}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-neutral-500">
                        Verified customer reviews are being collected for this piece.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Similar Products Section */}
        <section className="mt-16 border-t border-neutral-200 pt-12">
          <h2 className="text-center text-lg font-bold text-neutral-900 sm:text-xl">
            Similar Products
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {similarProducts.map((item) => (
              <ProductCard key={item.id} product={item} variant="similar" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
