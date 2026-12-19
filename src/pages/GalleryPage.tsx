import { useEffect, useState } from 'react';
import { Maximize2, MessageCircle, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/catalog';
import { GalleryCategory, GalleryItem } from '../types';
import { buildQuickItemWhatsAppUrl } from '../utils/whatsapp';
import { HennaMotifPlate } from '../components/HennaMotifPlate';
import { ResilientImage } from '../components/ResilientImage';

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Designs',
  'Rajasthani Bridal',
  'Arabic & Indo-Arabic',
  'Mandala & Minimal',
  'Feet & Ankle',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All Designs');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem]);

  const filteredItems =
    selectedCategory === 'All Designs'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-[#C4DDF0] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#0369A1]">Portfolio Lookbook</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#3B2113] sm:text-5xl">
            Mehendi Design Archive
          </h1>
          <p className="text-base leading-relaxed text-[#5C331C]">
            Browse signature bridal compositions, Indo-Arabic floral trails, and geometric lotus
            studies. Open any plate to inspect stain depth or request the exact pattern on WhatsApp.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter design gallery"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#C4DDF0] bg-[#E6F2FA] p-1"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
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

      {/* Bento / Editorial Gallery Grid */}
      <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, idx) => {
          const isWideFeature = idx === 0 && selectedCategory === 'All Designs';
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#C4DDF0] bg-white text-left cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                isWideFeature ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#E6F2FA] ${
                  isWideFeature ? 'aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                {item.image ? (
                  <ResilientImage
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <HennaMotifPlate
                    motifType={item.motifType || 'lotus-mandala'}
                    title={item.title}
                  />
                )}
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#3B2113]/85 px-2.5 py-1.5 text-[11px] font-medium text-white">
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-[#6E5242]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.applicationTime}</span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-bold text-[#3B2113]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5C331C]">{item.notes}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2113]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <div
            className="absolute inset-0"
            onClick={() => setActiveItem(null)}
            aria-hidden="true"
          />

          <div className="relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-2xl border border-[#C4DDF0] bg-white shadow-2xl md:grid-cols-12">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close design viewer"
              className="absolute top-3 right-3 z-20 rounded-lg border border-[#C4DDF0] bg-white p-2 text-[#3B2113] cursor-pointer hover:bg-[#E6F2FA]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[4/3] w-full bg-[#E6F2FA] md:col-span-7 md:aspect-auto">
              {activeItem.image ? (
                <ResilientImage
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <HennaMotifPlate
                  motifType={activeItem.motifType || 'lotus-mandala'}
                  title={activeItem.title}
                />
              )}
            </div>

            <div className="flex flex-col justify-between p-7 md:col-span-5">
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#0369A1]">{activeItem.category}</p>
                <h2
                  id="lightbox-title"
                  className="font-display text-3xl font-bold text-[#3B2113]"
                >
                  {activeItem.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#5C331C]">{activeItem.notes}</p>

                <dl className="space-y-2 border-t border-[#C4DDF0] pt-4 text-xs">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E5242]">Expected Stain Tone</dt>
                    <dd className="font-semibold text-[#3B2113]">{activeItem.stainTone}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#6E5242]">Application Time</dt>
                    <dd className="font-semibold text-[#3B2113]">{activeItem.applicationTime}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-[#C4DDF0]">
                <a
                  href={buildQuickItemWhatsAppUrl({
                    title: activeItem.title,
                    variantLabel: `${activeItem.category} (${activeItem.applicationTime})`,
                    price: 0,
                    type: 'design',
                    extraNote: activeItem.notes,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#5C331C] px-4 py-3 text-xs font-semibold text-white hover:bg-[#3B2113]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Request This Design on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
