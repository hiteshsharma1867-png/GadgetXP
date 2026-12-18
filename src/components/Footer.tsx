import { MessageCircle } from 'lucide-react';
import { CategoryId } from '../types/store';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigateCatalog: (category?: CategoryId) => void;
  onOpenWhatsApp: (message: string) => void;
  onOpenPriceEditor: () => void;
}

export function Footer({
  onNavigateHome,
  onNavigateCatalog,
  onOpenWhatsApp,
  onOpenPriceEditor,
}: FooterProps) {
  return (
    <footer className="bg-brand-black text-on-brand-black border-t border-neutral-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={onNavigateHome}
            className="text-left font-headline text-2xl text-white tracking-tight w-fit"
          >
            Gadget<span className="text-brand-orange">XP</span>
          </button>
          <p className="text-sm text-neutral-300 max-w-sm leading-relaxed">
            Smart gadgets for everyday setups—4K pocket drones, handheld consoles, GaN fast
            chargers, study lamps, tripods, and same-day mobile repair.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() =>
                onOpenWhatsApp('Hi GadgetXP! I would like to inquire about an order.')
              }
              className="inline-flex items-center gap-2 rounded-md bg-success text-on-success px-4 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </button>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5">
          <h3 className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
            Shop Categories
          </h3>
          <div className="flex flex-col gap-1.5 text-sm text-neutral-300 items-start">
            <button
              type="button"
              onClick={() => onNavigateCatalog('drones')}
              className="hover:text-white transition-colors"
            >
              Foldable Drones
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('gaming')}
              className="hover:text-white transition-colors"
            >
              Gaming Consoles
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('chargers')}
              className="hover:text-white transition-colors"
            >
              GaN & Car Chargers
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('lights')}
              className="hover:text-white transition-colors"
            >
              Study & Ambient Lamps
            </button>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5">
          <h3 className="text-xs font-semibold tracking-wider text-brand-orange uppercase">
            Support & Services
          </h3>
          <div className="flex flex-col gap-1.5 text-sm text-neutral-300 items-start">
            <button
              type="button"
              onClick={() => onNavigateCatalog('tripods')}
              className="hover:text-white transition-colors"
            >
              Tripods & Mounts
            </button>
            <button
              type="button"
              onClick={() => onNavigateCatalog('gifts')}
              className="hover:text-white transition-colors"
            >
              Custom Tech Gift Boxes
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenWhatsApp('Hi GadgetXP! I need a quote for same-day mobile repairing.')
              }
              className="hover:text-white transition-colors"
            >
              Same-Day Mobile Repair
            </button>
            <button
              type="button"
              onClick={onOpenPriceEditor}
              className="hover:text-white transition-colors"
            >
              Edit Catalog Prices
            </button>
            <a
              href="https://www.instagram.com/gadgetxp_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-orange hover:underline"
            >
              Instagram @gadgetxp_
            </a>
            <a
              href="https://share.google/8UMWowOWb3FDk3YO0"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-orange hover:underline"
            >
              YouTube Channel
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-400">
          <span>© {new Date().getFullYear()} GadgetXP. All rights reserved.</span>
          <span>Cash on Delivery & UPI Available · Fast Dispatch</span>
        </div>
      </div>
    </footer>
  );
}
