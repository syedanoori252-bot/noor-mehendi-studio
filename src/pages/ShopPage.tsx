import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import { HENNA_PRODUCTS } from '../data/catalog';
import { HennaProduct, ProductCategory } from '../types';
import { buildQuickItemWhatsAppUrl, formatINR } from '../utils/whatsapp';
import { ResilientImage } from '../components/ResilientImage';

interface ShopPageProps {
  onAddProductToBag: (product: HennaProduct, variantIndex: number) => void;
}

const PRODUCT_CATEGORIES: ProductCategory[] = [
  'All',
  'Henna Cones',
  'Aftercare',
  'Bridal Kits',
];

export function ShopPage({ onAddProductToBag }: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});

  const filteredProducts =
    selectedCategory === 'All'
      ? HENNA_PRODUCTS
      : HENNA_PRODUCTS.filter((p) => p.category === selectedCategory);

  const getVariantIndex = (productId: string) => selectedVariants[productId] ?? 0;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      <div className="flex flex-col gap-6 border-b border-[#C4DDF0] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-medium text-[#0369A1]">Small-Batch Botanical Store</p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-[#3B2113] sm:text-5xl">
            Organic Henna Cones &amp; Care
          </h1>
          <p className="text-base leading-relaxed text-[#5C331C]">
            Freshly hand-rolled every Tuesday and Friday with 100% pure Sojat henna leaves and
            essential oils. Add items to your Order Bag or order straight to WhatsApp.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter henna products"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#C4DDF0] bg-[#E6F2FA] p-1"
        >
          {PRODUCT_CATEGORIES.map((category) => {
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

      {/* Product Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {filteredProducts.map((product) => {
          const variantIdx = getVariantIndex(product.id);
          const activeVariant = product.variants[variantIdx] || product.variants[0];
          const quickWhatsAppUrl = buildQuickItemWhatsAppUrl({
            title: product.title,
            variantLabel: activeVariant.label,
            price: activeVariant.price,
            type: 'product',
          });

          return (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[#C4DDF0] bg-white transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E6F2FA]">
                <ResilientImage
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6E5242]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.shelfLife}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#3B2113]">
                    {product.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C331C]">
                    {product.description}
                  </p>
                  <p className="mt-3 text-xs text-[#6E5242]">
                    <span className="font-semibold text-[#3B2113]">Ingredients:</span>{' '}
                    {product.ingredients}
                  </p>

                  {/* Variant Selector */}
                  <div className="mt-5">
                    <span className="block text-xs font-semibold text-[#3B2113] mb-2">
                      Select Pack Size
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant, idx) => {
                        const isSelected = idx === variantIdx;
                        return (
                          <button
                            key={variant.label}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({
                                ...prev,
                                [product.id]: idx,
                              }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-[#0284C7] bg-[#E6F2FA] text-[#3B2113] font-semibold'
                                : 'border-[#C4DDF0] bg-[#F4F9FC] text-[#5C331C] hover:bg-[#E6F2FA]'
                            }`}
                          >
                            {variant.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-[#C4DDF0] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="block text-[11px] text-[#6E5242]">Pack Price</span>
                    <span className="text-xl font-bold tabular-nums text-[#3B2113]">
                      {formatINR(activeVariant.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAddProductToBag(product, variantIdx)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#5C331C] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap cursor-pointer hover:bg-[#3B2113]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>

                    <a
                      href={quickWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C4DDF0] bg-[#E6F2FA] px-4 py-2.5 text-xs font-semibold text-[#3B2113] whitespace-nowrap hover:bg-[#D3E8F6]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#0369A1]" aria-hidden="true" />
                      <span>Buy on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
