import { Link } from 'react-router-dom';
import { BrandLogo } from './Navbar';

const LEFT_LINKS = [
  { label: 'Living Room', to: '/living-room' },
  { label: 'Sofas', to: '/living-room/category?category=sofas' },
  { label: 'New Arrivals', to: '/living-room/category' },
];

const RIGHT_LINKS = [
  { label: 'Armchairs', to: '/living-room/category?category=armchairs' },
  { label: 'Tables', to: '/living-room/category?category=coffee-tables' },
  { label: 'Wall Decor', to: '/living-room/category?category=decor' },
];

const SOCIALS = [
  {
    name: 'Facebook',
    path: 'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z',
  },
  {
    name: 'Instagram',
    path: 'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z',
  },
  {
    name: 'Twitter',
    path: 'M22 5.92a8.24 8.24 0 0 1-2.36.65 4.13 4.13 0 0 0 1.81-2.28 8.21 8.21 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74A11.64 11.64 0 0 1 3.39 4.7a4.1 4.1 0 0 0 1.27 5.47 4.07 4.07 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.34a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67 0-.18 0-.35-.01-.53A8.35 8.35 0 0 0 22 5.92z',
  },
  {
    name: 'Pinterest',
    path: 'M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.79-.17-2 .04-2.86.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.82 1.49 1.82 1.79 0 3.16-1.89 3.16-4.61 0-2.41-1.73-4.1-4.21-4.1-2.87 0-4.55 2.15-4.55 4.37 0 .87.33 1.8.75 2.3.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.26-.59-2.05-2.42-2.05-3.9 0-3.17 2.3-6.08 6.64-6.08 3.49 0 6.2 2.49 6.2 5.81 0 3.46-2.18 6.25-5.21 6.25-1.02 0-1.97-.53-2.3-1.15l-.63 2.39c-.23.87-.84 1.97-1.25 2.63.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z',
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#0e0e0e] text-white mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Top Row: Left Links - Brand Logo - Right Links */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-white/15 pb-8 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {LEFT_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-xs font-medium uppercase tracking-wider text-neutral-300 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <BrandLogo />

          <div className="flex flex-wrap items-center justify-center gap-6">
            {RIGHT_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="text-xs font-medium uppercase tracking-wider text-neutral-300 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex flex-col items-center gap-4 pt-8">
          <div className="flex items-center gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={`#${social.name.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                aria-label={social.name}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-950 transition-transform hover:scale-110 hover:bg-[#f5b942]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>

          <p className="text-[11px] tracking-wide text-neutral-400">
            &copy; {new Date().getFullYear()} Looma Home Interiors. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
