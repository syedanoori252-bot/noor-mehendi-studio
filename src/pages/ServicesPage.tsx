import { useState } from 'react';
import { Check, MessageCircle, Plus } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/catalog';
import { ServiceCategory, ServicePackage } from '../types';
import { buildQuickItemWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { ResilientImage } from '../components/ResilientImage';

interface ServicesPageProps {
  onAddServiceToBag: (pkg: ServicePackage) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'All',
  'Bridal',
  'Engagement & Sangeet',
  'Festive & Guests',
];

export function ServicesPage({ onAddServiceToBag }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [guestHands, setGuestHands] = useState(20);
  const [styleTier, setStyleTier] = useState<'arabic' | 'mandala' | 'bridal-mix'>('arabic');

  const filteredPackages =
    selectedCategory === 'All'
      ? SERVICE_PACKAGES
      : SERVICE_PACKAGES.filter((p) => p.category === selectedCategory);

  const perHandRate = styleTier === 'arabic' ? 350 : styleTier === 'mandala' ? 450 : 600;
  const estimatedPartyTotal = guestHands * perHandRate;

  const customPartyWhatsApp = buildQuickItemWhatsAppUrl({
    title: `Custom Event Mehendi Party (${guestHands} Guest Hands)`,
    variantLabel:
      styleTier === 'arabic'
        ? 'Indo-Arabic Floral Trails'
        : styleTier === 'mandala'
        ? 'Lotus Mandalas & Wrist Cuffs'
        : 'Detailed Bridal-Guest Fusion',
    price: estimatedPartyTotal,
    type: 'service',
    extraNote: `Estimated for ${guestHands} single-side hands.`,
  });

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      {/* Page Intro */}
      <div className="flex flex-col gap-6 border-b border-[#C4DDF0] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#0369A1]">Bridal &amp; Event Services</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#3B2113] sm:text-5xl">
            Bespoke Mehendi Packages
          </h1>
          <p className="text-base leading-relaxed text-[#5C331C]">
            Every booking uses freshly mixed, 100% organic Sojat henna cones prepared 24 hours
            prior to your ceremony. Add any package to your Order Bag or confirm dates directly on
            WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter mehendi packages"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#C4DDF0] bg-[#E6F2FA] p-1"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#3B2113] shadow-xs'
                    : 'text-[#5C331C] hover:text-[#3B2113]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Packages Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredPackages.map((pkg) => {
          const quickWhatsApp = buildQuickItemWhatsAppUrl({
            title: pkg.title,
            variantLabel: `${pkg.duration} · ${pkg.coverage}`,
            price: pkg.price,
            type: 'service',
          });

          return (
            <article
              key={pkg.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#C4DDF0] bg-white transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6F2FA]">
                <ResilientImage
                  src={pkg.image}
                  alt={pkg.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6E5242]">
                    <span>{pkg.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pkg.duration}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#3B2113]">
                    {pkg.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#0369A1]">{pkg.coverage}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C331C]">
                    {pkg.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-[#E6F2FA] pt-4 text-xs text-[#5C331C]">
                    {pkg.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#C4DDF0] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-[#6E5242]">Package Investment</span>
                    <span className="text-lg font-bold tabular-nums text-[#3B2113]">
                      {formatINR(pkg.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAddServiceToBag(pkg)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#5C331C] px-3.5 py-2.5 text-xs font-semibold text-white whitespace-nowrap cursor-pointer hover:bg-[#3B2113]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>

                    <a
                      href={quickWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C4DDF0] bg-[#E6F2FA] px-3.5 py-2.5 text-xs font-semibold text-[#3B2113] whitespace-nowrap hover:bg-[#D3E8F6]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Interactive Sangeet / Guest Team Estimator */}
      <section className="mt-14 rounded-2xl border border-[#C4DDF0] bg-[#E6F2FA] p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-medium text-[#0369A1]">Custom Event Planning</p>
            <h2 className="font-display text-3xl font-bold text-[#3B2113]">
              Sangeet &amp; Guest Team Estimator
            </h2>
            <p className="text-sm leading-relaxed text-[#5C331C]">
              Hosting a wedding celebration, Eid gathering, or Haldi ceremony? Adjust the guest
              count and design intricacy below to estimate your artist troupe budget and send it
              directly to Syeda on WhatsApp.
            </p>
          </div>

          <div className="space-y-5 rounded-xl border border-[#C4DDF0] bg-white p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between text-sm font-medium text-[#3B2113]">
                <label htmlFor="guest-hands-range">Number of Guest Hands (single side)</label>
                <span className="font-bold tabular-nums text-[#0369A1]">{guestHands} hands</span>
              </div>
              <input
                id="guest-hands-range"
                type="range"
                min={10}
                max={80}
                step={2}
                value={guestHands}
                onChange={(e) => setGuestHands(Number(e.target.value))}
                className="mt-2 w-full accent-[#5C331C]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-[#5C331C] mb-2">
                Guest Design Coverage
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'arabic' as const, label: 'Arabic Trails' },
                  { id: 'mandala' as const, label: 'Lotus Mandalas' },
                  { id: 'bridal-mix' as const, label: 'Full Wrist Fill' },
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setStyleTier(tier.id)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                      styleTier === tier.id
                        ? 'border-[#5C331C] bg-[#5C331C] text-white'
                        : 'border-[#C4DDF0] bg-[#F4F9FC] text-[#3B2113] hover:bg-[#E6F2FA]'
                    }`}
                  >
                    {tier.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#C4DDF0] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#6E5242]">Estimated Event Total</p>
                <p className="font-display text-2xl font-bold tabular-nums text-[#3B2113]">
                  {formatINR(estimatedPartyTotal)}
                </p>
              </div>
              <a
                href={customPartyWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0369A1] px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#0284C7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Estimate via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
