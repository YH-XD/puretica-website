import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import PureticaLogo from './PureticaLogo';
import { NAV_ITEMS } from '../data/siteData';

function NavMenu({ onNavigate }) {
  const [openKey, setOpenKey] = useState(null);

  const toggle = (label) => {
    setOpenKey((prev) => (prev === label ? null : label));
  };

  return (
    <nav className="w-full mt-10" aria-label="Primary Navigation">
      <ul className="w-full">
        {NAV_ITEMS.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isOpen = openKey === item.label;

          return (
            <li key={item.label} className="border-b border-white/15">
              <div className="flex items-center justify-between">
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  onClick={(e) => {
                    if (hasChildren) {
                      e.preventDefault();
                      toggle(item.label);
                    } else if (onNavigate) {
                      onNavigate();
                    }
                  }}
                  className="flex-1 py-3.5 text-[12.5px] font-medium tracking-[0.14em] text-white/90 hover:text-[#5eead4] transition-colors uppercase"
                >
                  {item.label}
                </a>
                {hasChildren && (
                  <button
                    type="button"
                    onClick={() => toggle(item.label)}
                    aria-expanded={isOpen}
                    aria-label={`Toggle ${item.label}`}
                    className="p-2 text-white/75 hover:text-white transition-transform"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>

              {hasChildren && isOpen && (
                <ul className="pb-3 pl-3 space-y-2">
                  {item.children.map((sub) => (
                    <li key={sub.label}>
                      <a
                        href={sub.href}
                        onClick={onNavigate}
                        className="block py-1 text-[12px] text-white/75 hover:text-[#5eead4] transition-colors"
                      >
                        {sub.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Sticky Left Column (#ececec backdrop + #1c1d4e 331x900 sidebar) */}
      <div className="hidden lg:block w-[331px] shrink-0 bg-[#ececec]">
        <aside
          aria-label="PURETICA WATER FILTER SERVICE"
          className="sticky top-[65px] mt-[65px] w-[331px] h-[900px] bg-[#1c1d4e] px-5 py-[52px] flex flex-col items-center overflow-y-auto"
        >
          <a href="#top" className="focus:outline-none">
            <PureticaLogo showServiceTag showBadge size="md" />
          </a>
          <NavMenu />
          <div className="mt-auto pt-6 text-center text-[11.5px] text-white/70 space-y-1">
            <p className="text-[#5eead4] font-semibold">Klang Valley FREE Install</p>
            <p>WhatsApp: 016-326 9989</p>
          </div>
        </aside>
      </div>

      {/* Mobile Floating Circular Hamburger Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
        className="lg:hidden fixed left-3 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-[#18181b] text-white shadow-lg flex items-center justify-center hover:bg-black transition"
      >
        <Menu className="w-5 h-5 stroke-[1.75]" />
      </button>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-[290px] max-w-[82vw] h-full bg-[#1c1d4e] px-5 py-10 overflow-y-auto shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-4 right-4 p-2 text-white/80 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex justify-center">
              <PureticaLogo showServiceTag showBadge size="sm" />
            </div>
            <NavMenu onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
