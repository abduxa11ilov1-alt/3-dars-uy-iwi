import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';

const STYLE_LINKS = [
  { label: 'Modern Minimalist', to: '/living-room/category?material=Velvet' },
  { label: 'Cozy Neutral', to: '/living-room/category?material=Linen' },
  { label: 'Scandinavian', to: '/living-room/category?material=Wood' },
];

export default function LivingRoomPage() {
  const popularProducts = PRODUCTS.filter((p) => p.isPopular);
  const [startIndex, setStartIndex] = useState(0);

  const visiblePopular = [];
  for (let i = 0; i < Math.min(4, popularProducts.length); i++) {
    visiblePopular.push(popularProducts[(startIndex + i) % popularProducts.length]);
  }

  const handlePrev = () => {
    setStartIndex((prev) =>
      (prev - 1 + popularProducts.length) % popularProducts.length
    );
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % popularProducts.length);
  };

  return (
    <div className="bg-white">
      {/* Top Living Room Hero Banner */}
      <section className="relative bg-[#efefef] border-b border-neutral-200">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8a286d]">
              Curated Interiors
            </p>
            <h1 className="mt-2 text-2xl font-bold text-neutral-900 sm:text-3xl">
              Designed For Everyday Gathering
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
              Explore modular sofas, tactile accent chairs, and handcrafted wood tables
              tailored for bright modern living rooms.
            </p>
          </div>

          {/* Golden Circular Badge on bottom right matching Figma */}
          <Link
            to="/living-room/category"
            className="mt-6 sm:mt-0 sm:absolute sm:right-12 sm:-bottom-6 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f5b942] text-center shadow-md transition-transform hover:scale-105"
          >
            <span className="text-[10px] font-extrabold leading-tight uppercase text-neutral-950">
              New
              <br />
              Season
            </span>
          </Link>
        </div>
      </section>

      {/* LIVING ROOM 3x2 Subcategories */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-base font-bold uppercase tracking-[0.18em] text-neutral-900 sm:text-lg">
          LIVING ROOM
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/living-room/category?category=${category.id}`}
              className="group overflow-hidden border border-neutral-200 bg-white transition-all hover:border-[#8a286d] hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="bg-[#f4f4f4] px-4 py-3 text-center">
                <span className="text-xs font-semibold tracking-wide text-neutral-800 group-hover:text-[#8a286d] transition-colors">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Living Room Ideas Split Section */}
      <section className="bg-[#f4f4f4] py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
            Living Room Ideas
          </h2>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-7 overflow-hidden bg-white shadow-xs">
              <img
                src="/images/modern-sofa.jpg"
                alt="Scandinavian living room inspiration"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="md:col-span-5">
              <h3 className="text-base font-semibold text-neutral-900">
                Layered Textures &amp; Light
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600 sm:text-sm">
                Pair clean-lined seating with warm solid oak surfaces and soft woven
                cushions to create an inviting space for conversation and calm evenings.
              </p>

              <ul className="mt-4 space-y-2">
                {STYLE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-800 hover:text-[#8a286d] transition-colors"
                    >
                      <span className="text-[#8a286d]">&rsaquo;</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                <Link
                  to="/living-room/category"
                  className="inline-flex items-center justify-center rounded-sm bg-[#8a286d] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#731f5a]"
                >
                  Explore Ideas
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Most Popular On Our Site */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900 sm:text-xl">
            Most Popular On Our Site
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous popular items"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 hover:border-[#8a286d] hover:text-[#8a286d] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next popular items"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-neutral-700 hover:border-[#8a286d] hover:text-[#8a286d] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePopular.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="group flex flex-col bg-[#e2e2e2] p-3.5 transition-all hover:bg-[#d7d7d7]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-3 text-center">
                <h3 className="text-xs font-semibold text-neutral-900 line-clamp-1">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-neutral-700">
                  ${product.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
