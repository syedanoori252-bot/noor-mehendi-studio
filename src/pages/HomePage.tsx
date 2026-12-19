import { ArrowRight, MessageCircle, Plus } from 'lucide-react';
import {
  CLIENT_TESTIMONIALS,
  HENNA_PRODUCTS,
  IMAGES,
  SERVICE_PACKAGES,
} from '../data/catalog';
import { HennaProduct, PageRoute, ServicePackage } from '../types';
import {
  BRAND_HANDLE,
  BRAND_NAME,
  OWNER_DISPLAY_PHONE,
  buildWhatsAppLink,
  formatINR,
} from '../utils/whatsapp';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onAddServiceToBag: (pkg: ServicePackage) => void;
  onAddProductToBag: (product: HennaProduct, variantIndex: number) => void;
}

export function HomePage({
  onNavigate,
  onAddServiceToBag,
  onAddProductToBag,
}: HomePageProps) {
  const featuredServices = SERVICE_PACKAGES.filter((s) => s.featured);
  const featuredCones = HENNA_PRODUCTS[0];
  const directWhatsAppUrl = buildWhatsAppLink(
    `Hello ${BRAND_NAME}, I would like to inquire about bridal mehendi dates and organic henna cones.`
  );

  return (
    <div>
      {/* 1. Split-Screen Editorial Hero */}
      <section className="mx-auto max-w-[1200px] px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between rounded-2xl border border-[#C4DDF0] bg-white p-8 lg:col-span-6 lg:p-11">
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-wide text-[#0369A1]">
                25+ Years of Bridal Mastery · {BRAND_HANDLE}
              </p>
              <h1 className="font-display text-[clamp(2.35rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-[#3B2113] [text-wrap:balance]">
                Heirloom Mehendi &amp; Fresh Organic Henna
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#5C331C]">
                From intricate Rajasthani bridal storytelling to contemporary minimalist mandalas,
                every composition is drawn with freshly milled, triple-sifted Sojat henna for a
                deep mahogany stain.
              </p>
            </div>

            <div className="mt-8 space-y-5 border-t border-[#C4DDF0] pt-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#5C331C] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[#3B2113] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  <span>Explore Bridal Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#C4DDF0] bg-[#E6F2FA] px-5 py-3 text-sm font-semibold text-[#3B2113] whitespace-nowrap transition-colors duration-150 hover:bg-[#D3E8F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                >
                  <MessageCircle className="h-4 w-4 text-[#0369A1]" aria-hidden="true" />
                  <span>WhatsApp Studio</span>
                </a>
              </div>

              <p className="text-xs text-[#6E5242]">
                Instant booking &amp; cone orders routed directly to {OWNER_DISPLAY_PHONE}
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#C4DDF0] bg-[#E6F2FA] lg:col-span-6">
            <ResilientImage
              src={IMAGES.heroBridal}
              alt="Intricate dark brown bridal mehendi artwork against soft sky-blue silk drape"
              fallbackTitle="Syeda Signature Bridal Mehendi"
              className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
            />
          </div>
        </div>

        {/* Full-Width 4-Column Heritage Proof Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-[#C4DDF0] bg-[#E6F2FA] p-6 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold tabular-nums text-[#3B2113]">25+ Years</p>
            <p className="text-xs text-[#5C331C]">Studio craft &amp; bridal heritage since 2001</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold tabular-nums text-[#3B2113]">4,200+</p>
            <p className="text-xs text-[#5C331C]">Brides &amp; celebration ceremonies adorned</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold tabular-nums text-[#3B2113]">100% Pure</p>
            <p className="text-xs text-[#5C331C]">Chemical-free Sojat henna &amp; essential oils</p>
          </div>
          <div className="space-y-1">
            <p className="font-display text-3xl font-bold tabular-nums text-[#3B2113]">Direct</p>
            <p className="text-xs text-[#5C331C]">WhatsApp ordering on {OWNER_DISPLAY_PHONE}</p>
          </div>
        </div>
      </section>

      {/* 2. Featured Collection (Bridal Packages + Organic Cones) */}
      <section className="border-t border-[#C4DDF0] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#0369A1]">Signature Offerings</p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#3B2113] sm:text-4xl">
                Curated Services &amp; Fresh Cones
              </h2>
            </div>
            <div className="flex items-center gap-5 text-sm font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-[#5C331C] hover:text-[#0369A1] hover:underline cursor-pointer whitespace-nowrap"
              >
                All Packages
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="text-[#5C331C] hover:text-[#0369A1] hover:underline cursor-pointer whitespace-nowrap"
              >
                Shop All Cones
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {featuredServices.map((pkg) => (
              <article
                key={pkg.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#C4DDF0] bg-[#F4F9FC] transition-transform duration-150 hover:-translate-y-0.5"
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
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#3B2113]">
                      {pkg.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C331C]">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#C4DDF0] pt-4">
                    <span className="text-base font-bold tabular-nums text-[#3B2113]">
                      {formatINR(pkg.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onAddServiceToBag(pkg)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#5C331C] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#3B2113]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Featured Organic Cones Card */}
            <article className="flex flex-col overflow-hidden rounded-xl border border-[#C4DDF0] bg-[#F4F9FC] transition-transform duration-150 hover:-translate-y-0.5">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6F2FA]">
                <ResilientImage
                  src={featuredCones.image}
                  alt={featuredCones.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6E5242]">
                    <span>{featuredCones.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Freshly Mixed</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#3B2113]">
                    {featuredCones.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C331C]">
                    {featuredCones.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C4DDF0] pt-4">
                  <span className="text-base font-bold tabular-nums text-[#3B2113]">
                    From {formatINR(featuredCones.variants[0].price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAddProductToBag(featuredCones, 0)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0369A1] px-4 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-[#0284C7]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Order Pack (6)</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Craftsmanship & Client Proof */}
      <section className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="overflow-hidden rounded-2xl border border-[#C4DDF0] bg-white lg:col-span-5">
            <ResilientImage
              src={IMAGES.organicCones}
              alt="Hand-rolled brown organic henna cones with fresh Sojat paste on sky-blue stone"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-medium text-[#0369A1]">Botanical Purity</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#3B2113] sm:text-4xl [text-wrap:balance]">
              Mixed Fresh to Order, Never Stored on Shelves
            </h2>
            <p className="text-base leading-relaxed text-[#5C331C]">
              With over two and a half decades of formulation mastery, Syeda mills every batch from
              sun-dried Sojat henna leaves blended only with pure cajeput, eucalyptus, and lavender
              essential oils. Every cone is hand-rolled with a 0.4mm precision tip for crisp fine
              lines and rich espresso-brown stain development.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="rounded-lg border border-[#C4DDF0] bg-white px-5 py-2.5 text-sm font-semibold text-[#3B2113] cursor-pointer hover:bg-[#E6F2FA]"
              >
                View Design Lookbook
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="rounded-lg bg-[#5C331C] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[#3B2113]"
              >
                Reserve Wedding Date
              </button>
            </div>
          </div>
        </div>

        {/* Client Proof */}
        <div className="mt-14 border-t border-[#C4DDF0] pt-12">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#0369A1]">Brides &amp; Artists</p>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#3B2113]">
              Words from Recent Celebrations
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-[#C4DDF0] bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-[#5C331C]">“{item.quote}”</p>
                <footer className="mt-5 border-t border-[#E6F2FA] pt-4">
                  <p className="text-sm font-semibold text-[#3B2113]">{item.client}</p>
                  <p className="text-xs text-[#6E5242]">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
