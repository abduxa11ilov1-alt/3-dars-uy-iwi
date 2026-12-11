import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const MATERIALS = ['Velvet', 'Fabric', 'Linen', 'Wood'];
const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-300', label: 'Under $300' },
  { id: '300-700', label: '$300 – $700' },
  { id: 'over-700', label: '$700+' },
];

const ITEMS_PER_PAGE = 9;

export default function CategoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const initialMaterial = searchParams.get('material');

  const [selectedCategories, setSelectedCategories] = useState(
    initialCategory ? [initialCategory] : []
  );
  const [selectedMaterials, setSelectedMaterials] = useState(
    initialMaterial ? [initialMaterial] : []
  );
  const [priceRange, setPriceRange] = useState('all');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query param changes (e.g. clicking category link from Navbar/Footer)
  useEffect(() => {
    const cat = searchParams.get('category');
    const mat = searchParams.get('material');
    if (cat) setSelectedCategories([cat]);
    if (mat) setSelectedMaterials([mat]);
    setCurrentPage(1);
  }, [searchParams]);

  const toggleItem = (value, list, setter) => {
    setCurrentPage(1);
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedMaterials([]);
    setPriceRange('all');
    setInStockOnly(false);
    setSortBy('featured');
    setCurrentPage(1);
    setSearchParams({});
  };

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of CATEGORIES) {
      counts[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length;
    }
    return counts;
  }, []);

  const materialCounts = useMemo(() => {
    const counts = {};
    for (const mat of MATERIALS) {
      counts[mat] = PRODUCTS.filter((p) => p.material === mat).length;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category)
      ) {
        return false;
      }
      if (
        selectedMaterials.length > 0 &&
        !selectedMaterials.includes(product.material)
      ) {
        return false;
      }
      if (inStockOnly && !product.inStock) return false;
      if (priceRange === 'under-300' && product.price >= 300) return false;
      if (
        priceRange === '300-700' &&
        (product.price < 300 || product.price > 700)
      ) {
        return false;
      }
      if (priceRange === 'over-700' && product.price <= 700) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategories, selectedMaterials, inStockOnly, priceRange, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const activeFilterCount =
    selectedCategories.length +
    selectedMaterials.length +
    (priceRange !== 'all' ? 1 : 0) +
    (inStockOnly ? 1 : 0);

  const activeHeading =
    selectedCategories.length === 1
      ? CATEGORIES.find((c) => c.id === selectedCategories[0])?.name || 'Living Room'
      : 'All Living Room Furniture';

  const filterSidebarContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-900">
          Filters
        </h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-medium text-[#8a286d] hover:underline cursor-pointer"
          >
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-700">
          Category
        </h3>
        <div className="space-y-2.5">
          {CATEGORIES.map((cat) => (
            <label
              key={cat.id}
              className="flex cursor-pointer items-center justify-between text-xs text-neutral-700 hover:text-neutral-950"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.id)}
                  onChange={() =>
                    toggleItem(cat.id, selectedCategories, setSelectedCategories)
                  }
                  className="h-3.5 w-3.5 rounded-xs accent-[#8a286d]"
                />
                <span>{cat.name}</span>
              </span>
              <span className="text-neutral-400">({categoryCounts[cat.id] || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Material Filter */}
      <div className="border-t border-neutral-200 pt-5">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-700">
          Material
        </h3>
        <div className="space-y-2.5">
          {MATERIALS.map((mat) => (
            <label
              key={mat}
              className="flex cursor-pointer items-center justify-between text-xs text-neutral-700 hover:text-neutral-950"
            >
              <span className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={selectedMaterials.includes(mat)}
                  onChange={() =>
                    toggleItem(mat, selectedMaterials, setSelectedMaterials)
                  }
                  className="h-3.5 w-3.5 rounded-xs accent-[#8a286d]"
                />
                <span>{mat}</span>
              </span>
              <span className="text-neutral-400">({materialCounts[mat] || 0})</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div className="border-t border-neutral-200 pt-5">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-neutral-700">
          Price
        </h3>
        <div className="space-y-2.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.id}
              className="flex cursor-pointer items-center gap-2.5 text-xs text-neutral-700 hover:text-neutral-950"
            >
              <input
                type="radio"
                name="priceRange"
                checked={priceRange === range.id}
                onChange={() => {
                  setPriceRange(range.id);
                  setCurrentPage(1);
                }}
                className="h-3.5 w-3.5 accent-[#8a286d]"
              />
              <span>{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-neutral-200 pt-5">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-neutral-800">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              setCurrentPage(1);
            }}
            className="h-3.5 w-3.5 rounded-xs accent-[#8a286d]"
          />
          <span>In Stock Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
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
          <span className="font-medium text-neutral-900">{activeHeading}</span>
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-24">{filterSidebarContent}</div>
          </aside>

          {/* Main Product Grid Area */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <h1 className="text-lg font-bold text-neutral-900 sm:text-xl">
                  {activeHeading}
                </h1>
                <p className="mt-0.5 text-xs text-neutral-500">
                  Showing {paginatedProducts.length} of {filteredProducts.length} items
                </p>
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile Filter Button */}
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="inline-flex lg:hidden items-center gap-1.5 rounded-sm border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-800 hover:border-[#8a286d] cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>

                <label className="flex items-center gap-2 text-xs text-neutral-600">
                  <span className="hidden sm:inline">Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-sm border border-neutral-300 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-800 focus:border-[#8a286d] focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </label>
              </div>
            </div>

            {/* Grid */}
            {paginatedProducts.length === 0 ? (
              <div className="rounded-md border border-dashed border-neutral-300 py-16 text-center">
                <p className="text-sm font-medium text-neutral-700">
                  No furniture matches your current filters.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 rounded-sm bg-[#8a286d] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#731f5a] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} variant="catalog" />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-10 flex items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-300 text-neutral-700 disabled:opacity-40 hover:border-[#8a286d] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`flex h-8 w-8 items-center justify-center rounded-sm text-xs font-semibold transition-colors cursor-pointer ${
                        safePage === page
                          ? 'bg-[#8a286d] text-white'
                          : 'border border-neutral-300 text-neutral-700 hover:border-[#8a286d]'
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={safePage === totalPages}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  aria-label="Next page"
                  className="flex h-8 w-8 items-center justify-center rounded-sm border border-neutral-300 text-neutral-700 disabled:opacity-40 hover:border-[#8a286d] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white p-5 shadow-2xl overflow-y-auto">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-bold text-neutral-900">Filter Catalog</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-1 text-neutral-500 hover:bg-neutral-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterSidebarContent}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full rounded-sm bg-[#8a286d] py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
