import { MessageCircle } from 'lucide-react';
import { PageRoute } from '../types';
import {
  BRAND_HANDLE,
  BRAND_NAME,
  OWNER_DISPLAY_PHONE,
  buildWhatsAppLink,
} from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const quickWhatsAppUrl = buildWhatsAppLink(
    `Hello ${BRAND_NAME}, I visited your website (${BRAND_HANDLE}) and would like to inquire about mehendi bookings or organic henna cones.`
  );

  return (
    <footer className="border-t border-[#C4DDF0] bg-[#E6F2FA] text-[#3B2113]">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#3B2113]">
              {BRAND_NAME}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#5C331C]">
              Over 25 years of artisanal bridal mehendi mastery, bespoke wedding compositions, and
              freshly milled 100% organic Sojat henna cones crafted without synthetic dyes.
            </p>
            <div className="pt-2">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5C331C] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B2113] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp {OWNER_DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
              Explore Pages
            </h3>
            <ul className="space-y-2 text-sm text-[#5C331C]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#3B2113] hover:underline cursor-pointer"
                >
                  Home Atelier
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#3B2113] hover:underline cursor-pointer"
                >
                  Bridal &amp; Event Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="hover:text-[#3B2113] hover:underline cursor-pointer"
                >
                  Design Lookbook
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-[#3B2113] hover:underline cursor-pointer"
                >
                  Organic Henna Cones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#3B2113] hover:underline cursor-pointer"
                >
                  Book Consultation
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#0369A1]">
              Direct Studio Desk
            </h3>
            <div className="space-y-2 text-sm text-[#5C331C]">
              <p>
                Handle: <span className="font-semibold text-[#3B2113]">{BRAND_HANDLE}</span>
              </p>
              <p>
                WhatsApp Orders:{' '}
                <span className="font-semibold tabular-nums text-[#3B2113]">
                  {OWNER_DISPLAY_PHONE}
                </span>
              </p>
              <p>Studio Hours: Tue – Sun · 10:00 AM – 8:00 PM</p>
              <p className="text-xs text-[#6E5242]">
                Destination bridal bookings &amp; nationwide chilled cone dispatch available.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#C4DDF0] pt-6 text-xs text-[#6E5242] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} ({BRAND_HANDLE}). All rights reserved.
          </p>
          <p>Pure Organic Henna · Hand-Crafted Since 2001</p>
        </div>
      </div>
    </footer>
  );
}
