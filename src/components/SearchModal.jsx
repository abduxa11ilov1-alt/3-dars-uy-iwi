import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  if (!searchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.categoryLabel.toLowerCase().includes(trimmed) ||
          p.material.toLowerCase().includes(trimmed)
      )
    : PRODUCTS.slice(0, 4);

  const goTo = (path) => {
    setSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-20">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-lg bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-neutral-200 px-4 py-3.5">
          <Search className="h-5 w-5 text-neutral-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sofas, armchairs, coffee tables, velvet..."
            className="w-full text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="rounded-full p-1 text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4 max-h-[65vh] overflow-y-auto">
          <div className="mb-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => goTo(`/living-room/category?category=${cat.id}`)}
                className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 hover:border-[#8a286d] hover:text-[#8a286d] transition-colors cursor-pointer"
              >
                {cat.name}
              </button>
            ))}
          </div>

          <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
            {trimmed ? `Results (${matches.length})` : 'Popular Pieces'}
          </p>

          {matches.length === 0 ? (
            <p className="py-8 text-center text-sm text-neutral-500">
              No furniture matched "{query}". Try "sofa", "velvet", or "oak".
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {matches.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => goTo(`/product/${product.id}`)}
                  className="flex items-center gap-3 rounded-md p-2 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-14 w-14 rounded object-cover bg-neutral-100"
                  />
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{product.name}</p>
                    <p className="text-xs text-neutral-500">
                      {product.categoryLabel} &middot; ${product.price}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
