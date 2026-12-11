import { Link } from 'react-router-dom';
import { HOME_INSPIRATION_CARDS, WHATS_NEW_CARDS } from '../data/products';

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[#f4f4f4] pt-12 pb-14 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Your Best Value Products
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            Thoughtfully crafted sofas, accent chairs, and solid wood pieces designed to
            bring lasting comfort and warmth to every corner of your home.
          </p>
          <div className="mt-6">
            <Link
              to="/living-room/category"
              className="inline-flex items-center justify-center rounded-sm bg-[#8a286d] px-7 py-2.5 text-xs font-semibold uppercase tracking-wider text-white shadow-xs transition-colors hover:bg-[#731f5a]"
            >
              Shop Now
            </Link>
          </div>

          {/* Featured Hero Sofa Card */}
          <div className="relative mx-auto mt-10 max-w-3xl overflow-hidden bg-white shadow-sm">
            <Link to="/product/kensington-velvet-sofa" className="block group">
              <img
                src="/images/hero-sofa.jpg"
                alt="Kensington Velvet Sofa in modern living room"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              {/* Yellow circular badge matching Figma */}
              <div className="absolute top-4 left-1/4 -translate-x-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#f5b942] text-center shadow-md">
                <span className="text-[10px] sm:text-[11px] font-extrabold leading-tight uppercase text-neutral-950">
                  Best
                  <br />
                  Seller
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Inspiration Grid (2x2) */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-center text-xl font-bold text-neutral-900 sm:text-2xl">
          Get home inspiration from our Refreshing Ideas
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {HOME_INSPIRATION_CARDS.map((card) => (
            <Link
              key={card.id}
              to={card.to}
              className="group block overflow-hidden border-2 border-transparent bg-white transition-all hover:border-[#8a286d] hover:shadow-md"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-2 pt-3 pb-2">
                <h3 className="text-sm font-semibold text-neutral-900 group-hover:text-[#8a286d] transition-colors">
                  {card.title}
                </h3>
                <p className="mt-0.5 text-xs text-neutral-500">{card.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* What's New In Store (3 columns) */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-xl font-bold text-neutral-900 sm:text-2xl">
          Looking For What&apos;s New In Store?
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WHATS_NEW_CARDS.map((item) => (
            <article key={item.id} className="group flex flex-col bg-white">
              <Link
                to={`/product/${item.productId}`}
                className="aspect-[4/3] w-full overflow-hidden bg-neutral-100"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col pt-3">
                <h3 className="text-sm font-semibold text-neutral-900">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
                  {item.description}
                </p>
                <Link
                  to={`/product/${item.productId}`}
                  className="mt-3 inline-flex items-center text-xs font-semibold text-neutral-800 hover:text-[#8a286d] transition-colors"
                >
                  See More &rsaquo;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Black Friday / Clearance Sale Banner */}
      <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
        <Link
          to="/living-room/category"
          className="group grid grid-cols-1 overflow-hidden shadow-sm md:grid-cols-12"
        >
          {/* Left Red Panel */}
          <div className="relative flex flex-col items-center justify-center bg-[#df4343] px-6 py-10 text-center md:col-span-7 sm:py-12">
            {/* Hanging SALE tags */}
            <div className="mb-3 flex items-center justify-center gap-2 sm:gap-3">
              {['S', 'A', 'L', 'E'].map((letter) => (
                <div key={letter} className="relative flex flex-col items-center">
                  <span className="h-4 w-0.5 bg-white/70" />
                  <span className="flex h-10 w-8 sm:h-12 sm:w-10 items-center justify-center rounded-xs bg-white text-lg sm:text-xl font-black text-neutral-900 shadow-sm">
                    {letter}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-3xl font-black tracking-wider text-neutral-900 uppercase sm:text-4xl">
              BLACK
              <br />
              FRIDAY
            </p>
          </div>

          {/* Right Gray Panel */}
          <div className="flex flex-col items-center justify-center bg-[#c8c8c8] px-6 py-10 text-center md:col-span-5">
            <p className="text-sm font-bold tracking-wider text-neutral-900 uppercase sm:text-base">
              CLEARANCE SALE
            </p>
            <p className="mt-1.5 text-lg font-extrabold text-[#731f5a] sm:text-xl">
              Up to 60% OFF
            </p>
            <span className="mt-4 inline-flex items-center rounded-sm bg-neutral-900 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors group-hover:bg-[#8a286d]">
              Shop Deals &rsaquo;
            </span>
          </div>
        </Link>
      </section>
    </div>
  );
}
