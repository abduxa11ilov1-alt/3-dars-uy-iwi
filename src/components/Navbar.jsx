import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function BrandLogo({ className = '' }) {
  return (
    <Link to="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-white text-neutral-950 transition-transform group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M4 11V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-1v2h-2v-2H6v2H4v-2H3a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h1zm2 0h12V6H6v5z" />
        </svg>
      </span>
      <span className="text-base font-bold tracking-[0.14em] text-white uppercase">
        LOOMA
      </span>
    </Link>
  );
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Living Room', to: '/living-room' },
  { label: 'Catalog', to: '/living-room/category' },
  { label: 'Sofas', to: '/living-room/category?category=sofas' },
  { label: 'Decor', to: '/living-room/category?category=decor' },
];

export default function Navbar() {
  const { cartCount, setCartOpen, setSearchOpen, wishlist } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, search } = useLocation();

  const isLinkActive = (to) => {
    const [targetPath, targetSearch = ''] = to.split('?');
    if (targetSearch) {
      return pathname === targetPath && search === `?${targetSearch}`;
    }
    if (targetPath === '/living-room/category') {
      return pathname === targetPath && !search;
    }
    return pathname === targetPath;
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0e0e0e] text-white border-b border-white/10">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <BrandLogo />

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link.to);
            return (
              <Link
                key={link.label}
                to={link.to}
                className={`text-xs font-medium tracking-wide uppercase transition-colors ${
                  active
                    ? 'text-white border-b border-[#d46cb4] pb-0.5'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
            className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            to="/living-room/category"
            aria-label="Saved items"
            className="relative hidden sm:flex h-9 w-9 items-center justify-center rounded-full text-neutral-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#f5b942] px-1 text-[10px] font-bold text-neutral-950">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-neutral-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#8a286d] px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full text-neutral-200 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#141414] px-4 py-4">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link.to);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#8a286d] text-white'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
