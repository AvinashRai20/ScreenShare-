import { useState } from 'react';

const navItems = [
  { label: 'Products', hasDropdown: true },
  { label: 'AI', icon: 'sparkle' },
  { label: 'Solutions', hasDropdown: true },
  { label: 'Pricing' },
];

const NavbarSaas = ({
  logoText = 'Your Brand',
  logoSubtext = 'Custom logo',
  logoComponent,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 border-b border-white/10 shadow-xl shadow-slate-950/30">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-sky-300">
              {logoComponent ? logoComponent : logoText.charAt(0).toUpperCase()}
            </span>
            <div className="hidden min-w-0 flex-col sm:flex">
              <span className="truncate text-base font-semibold text-white">{logoText}</span>
              <span className="truncate text-xs text-slate-400">{logoSubtext}</span>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                className="group inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {item.icon === 'sparkle' ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-sky-300"
                  >
                    <path d="M11.7 2.33a.75.75 0 011.2 0l1.03 1.35a.75.75 0 00.4.29l1.5.4a.75.75 0 01.42 1.2l-.86 1.18a.75.75 0 000 .8l.86 1.18a.75.75 0 01-.42 1.2l-1.5.4a.75.75 0 00-.4.29l-1.03 1.35a.75.75 0 01-1.2 0l-1.03-1.35a.75.75 0 00-.4-.29l-1.5-.4a.75.75 0 01-.42-1.2l.86-1.18a.75.75 0 000-.8l-.86-1.18a.75.75 0 01.42-1.2l1.5-.4a.75.75 0 00.4-.29L11.7 2.33z" />
                    <path d="M5.25 11.5a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zm13.5 0a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zm-6.75 6.75a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75z" />
                  </svg>
                ) : null}
                <span>{item.label}</span>
                {item.hasDropdown ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-4 w-4 transition duration-200 group-hover:text-sky-300"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : null}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/80 text-slate-200 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <span className="sr-only">Search</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M10.5 3a7.5 7.5 0 015.984 12.036l4.74 4.74a1.5 1.5 0 11-2.122 2.122l-4.74-4.74A7.5 7.5 0 1110.5 3zm0 3a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" />
            </svg>
          </button>

          <button
            type="button"
            className="hidden items-center gap-1 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white lg:inline-flex"
          >
            <span>Meet</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
            </svg>
          </button>

          <div className="hidden items-center gap-2 lg:flex">
            <a href="#" className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">
              Sign In
            </a>
            <a href="#" className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white">
              Support
            </a>
          </div>

          <button className="hidden rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-white/10 lg:inline-flex">
            Contact Sales
          </button>
          <button className="hidden rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400 lg:inline-flex">
            Sign Up Free
          </button>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/80 text-slate-200 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500 lg:hidden"
            onClick={() => setIsMobileOpen((open) => !open)}
            aria-expanded={isMobileOpen}
          >
            <span className="sr-only">Toggle mobile menu</span>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M4 5h4a1 1 0 110 2H4a1 1 0 110-2zm6 0h4a1 1 0 110 2h-4a1 1 0 110-2zm6 0h4a1 1 0 110 2h-4a1 1 0 110-2zm-12 6h4a1 1 0 110 2H4a1 1 0 110-2zm6 0h4a1 1 0 110 2h-4a1 1 0 110-2zm6 0h4a1 1 0 110 2h-4a1 1 0 110-2zm-12 6h4a1 1 0 110 2H4a1 1 0 110-2zm6 0h4a1 1 0 110 2h-4a1 1 0 110-2zm6 0h4a1 1 0 110 2h-4a1 1 0 110-2z" />
            </svg>
          </button>
        </div>
      </div>

      <div className={`mt-3 rounded-3xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-slate-950/20 transition-all duration-300 lg:hidden ${isMobileOpen ? 'block' : 'hidden'}`}>
        <div className="space-y-2">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/30 hover:bg-white/10"
            >
              <span className="inline-flex items-center gap-2">
                {item.icon === 'sparkle' ? (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-sky-300">
                    <path d="M11.7 2.33a.75.75 0 011.2 0l1.03 1.35a.75.75 0 00.4.29l1.5.4a.75.75 0 01.42 1.2l-.86 1.18a.75.75 0 000 .8l.86 1.18a.75.75 0 01-.42 1.2l-1.5.4a.75.75 0 00-.4.29l-1.03 1.35a.75.75 0 01-1.2 0l-1.03-1.35a.75.75 0 00-.4-.29l-1.5-.4a.75.75 0 01-.42-1.2l.86-1.18a.75.75 0 000-.8l-.86-1.18a.75.75 0 01.42-1.2l1.5-.4a.75.75 0 00.4-.29L11.7 2.33z" />
                    <path d="M5.25 11.5a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zm13.5 0a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75zm-6.75 6.75a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5a.75.75 0 01.75-.75z" />
                  </svg>
                ) : null}
                {item.label}
              </span>
              {item.hasDropdown ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-slate-400">
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
                </svg>
              ) : null}
            </a>
          ))}

          <div className="grid gap-2">
            <a href="#" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10">Meet</a>
            <a href="#" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10">Sign In</a>
            <a href="#" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/10">Support</a>
            <button className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-white/10">Contact Sales</button>
            <button className="rounded-2xl bg-sky-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-sky-400">Sign Up Free</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavbarSaas;
