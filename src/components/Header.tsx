import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { AppView, CategoryId } from '../types/store';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentView: AppView;
  activeCategory: CategoryId;
  cartCount: number;
  onNavigateHome: () => void;
  onNavigateCatalog: (category?: CategoryId, focusSearch?: boolean) => void;
  onNavigateServices: () => void;
  onOpenCart: () => void;
}

export function Header({
  currentView,
  activeCategory,
  cartCount,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateServices,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (fn: () => void) => {
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Top Announcement Bar */}
      <div className="bg-brand-black text-on-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs font-semibold tracking-wide">
          <span className="truncate">SMART GADGETS · BETTER TOMORROW</span>
          <a
            href="https://www.instagram.com/gadgetxp_/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange hover:underline whitespace-nowrap shrink-0"
          >
            @gadgetxp_
          </a>
        </div>
      </div>

      {/* Main Website Navigation Bar (3-Zone Top Bar Contract) */}
      <header className="bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo */}
          <button
            type="button"
            onClick={() => handleNavClick(onNavigateHome)}
            aria-label="GadgetXP Home"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-orange rounded"
          >
            <BrandLogo className="h-8 w-auto" />
          </button>

          {/* Zone 2: Clean Desktop Text Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-light-on-surface-variant"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                currentView === 'home'
                  ? 'border-brand-orange text-light-on-surface'
                  : 'border-transparent hover:text-light-on-surface hover:border-light-outline-variant'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('all')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                currentView === 'catalog' && activeCategory === 'all'
                  ? 'border-brand-orange text-light-on-surface'
                  : 'border-transparent hover:text-light-on-surface hover:border-light-outline-variant'
              }`}
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('drones')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                currentView === 'catalog' && activeCategory === 'drones'
                  ? 'border-brand-orange text-light-on-surface'
                  : 'border-transparent hover:text-light-on-surface hover:border-light-outline-variant'
              }`}
            >
              Drones
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('lights')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 ${
                currentView === 'catalog' && activeCategory === 'lights'
                  ? 'border-brand-orange text-light-on-surface'
                  : 'border-transparent hover:text-light-on-surface hover:border-light-outline-variant'
              }`}
            >
              Lights & Lamps
            </button>
            <button
              type="button"
              onClick={onNavigateServices}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-light-on-surface hover:border-light-outline-variant transition-colors duration-150"
            >
              Repair & Gifts
            </button>
          </nav>

          {/* Zone 3: Search & Cart Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateCatalog('all', true))}
              aria-label="Search gadgets"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant transition-colors duration-150 hover:bg-light-surface-container-high"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative inline-flex items-center gap-2 h-10 px-3.5 rounded-full bg-brand-black text-white text-xs font-semibold transition-colors duration-150 hover:bg-light-on-surface-variant whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4 text-brand-orange" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-brand-orange text-on-brand-orange font-mono text-xs font-semibold tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-high"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-light-surface border-t border-light-outline-variant px-4 py-3 flex flex-col gap-1"
          >
            <button
              type="button"
              onClick={() => handleNavClick(onNavigateHome)}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold ${
                currentView === 'home'
                  ? 'bg-orange-tint text-on-orange-tint'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateCatalog('all'))}
              className={`w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold ${
                currentView === 'catalog' && activeCategory === 'all'
                  ? 'bg-orange-tint text-on-orange-tint'
                  : 'text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              Shop All 17 Gadgets
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateCatalog('drones'))}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-light-on-surface hover:bg-light-surface-container"
            >
              Drones
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(() => onNavigateCatalog('lights'))}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-light-on-surface hover:bg-light-surface-container"
            >
              Lights & Lamps
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onNavigateServices)}
              className="w-full text-left px-3 py-2.5 rounded-md text-sm font-semibold text-light-on-surface hover:bg-light-surface-container"
            >
              Repair & Gift Items
            </button>
          </nav>
        )}
      </header>
    </div>
  );
}
