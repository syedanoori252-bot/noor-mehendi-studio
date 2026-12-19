import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CustomerOrderInfo, OrderBagItem } from '../types';
import {
  OWNER_DISPLAY_PHONE,
  buildBagWhatsAppMessage,
  buildWhatsAppLink,
  formatINR,
} from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface OrderBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: OrderBagItem[];
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onBrowseShop: () => void;
}

export function OrderBagDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onBrowseShop,
}: OrderBagDrawerProps) {
  const [customer, setCustomer] = useState<CustomerOrderInfo>({
    name: '',
    phone: '',
    eventOrDeliveryDate: '',
    addressOrVenue: '',
    notes: '',
  });
  const [orderRef] = useState(
    () => `SH-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [copied, setCopied] = useState(false);
  const [dispatched, setDispatched] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const message = buildBagWhatsAppMessage(items, customer, orderRef);
  const whatsappUrl = buildWhatsAppLink(message);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customer.name.trim() || !customer.phone.trim()) {
      e.preventDefault();
      setFormError('Please enter your name and phone number before sending your order.');
      return;
    }
    setFormError('');
    setDispatched(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3B2113]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-bag-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#C4DDF0] bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#C4DDF0] bg-[#E6F2FA] px-6 py-4">
          <div>
            <h2
              id="order-bag-title"
              className="font-display text-2xl font-bold text-[#3B2113]"
            >
              Your Order Bag
            </h2>
            <p className="text-xs text-[#5C331C]">
              Direct WhatsApp checkout to {OWNER_DISPLAY_PHONE}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="rounded-lg border border-[#C4DDF0] bg-white p-2 text-[#3B2113] cursor-pointer hover:bg-[#F4F9FC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-[#C4DDF0] bg-[#F4F9FC] px-6 py-14 text-center">
              <ShoppingBag className="h-10 w-10 text-[#0284C7] mb-3" strokeWidth={1.5} />
              <h3 className="font-display text-xl font-semibold text-[#3B2113]">
                Your bag is currently empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#6E5242]">
                Add bridal mehendi packages or organic Sojat henna cones to send an instant order
                on WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseShop();
                }}
                className="mt-5 rounded-lg bg-[#5C331C] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer hover:bg-[#3B2113]"
              >
                Browse Organic Cones
              </button>
            </div>
          ) : (
            <>
              {/* Itemized list */}
              <ul className="divide-y divide-[#C4DDF0] border-b border-[#C4DDF0]">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <div className="h-18 w-18 shrink-0 overflow-hidden rounded-lg border border-[#C4DDF0] bg-[#F4F9FC]">
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-[#0369A1] font-medium">
                            {item.type === 'service' ? 'Mehendi Package' : 'Organic Henna'}
                          </p>
                          <h3 className="text-sm font-semibold text-[#3B2113]">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#6E5242]">{item.variantLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="p-1 text-[#6E5242] hover:text-[#3B2113] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#C4DDF0] bg-[#F4F9FC]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="p-1.5 text-[#3B2113] hover:bg-[#E6F2FA] cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold tabular-nums text-[#3B2113]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="p-1.5 text-[#3B2113] hover:bg-[#E6F2FA] cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#3B2113]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Customer Details Form */}
              <div className="space-y-3 rounded-xl border border-[#C4DDF0] bg-[#F4F9FC] p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-[#3B2113]">
                    Delivery or Event Details
                  </h3>
                  <span className="text-xs font-medium tabular-nums text-[#0369A1]">
                    Ref {orderRef}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bag-name"
                      className="block text-xs font-medium text-[#5C331C] mb-1"
                    >
                      Your Name *
                    </label>
                    <input
                      id="bag-name"
                      type="text"
                      value={customer.name}
                      onChange={(e) => {
                        setFormError('');
                        setCustomer({ ...customer, name: e.target.value });
                      }}
                      placeholder="e.g. Ayesha Khan"
                      className="w-full rounded-lg border border-[#C4DDF0] bg-white px-3 py-2 text-sm text-[#3B2113] placeholder:text-[#6E5242]/60 focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bag-phone"
                      className="block text-xs font-medium text-[#5C331C] mb-1"
                    >
                      Mobile / WhatsApp *
                    </label>
                    <input
                      id="bag-phone"
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => {
                        setFormError('');
                        setCustomer({ ...customer, phone: e.target.value });
                      }}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-lg border border-[#C4DDF0] bg-white px-3 py-2 text-sm text-[#3B2113] placeholder:text-[#6E5242]/60 focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bag-date"
                      className="block text-xs font-medium text-[#5C331C] mb-1"
                    >
                      Event or Delivery Date
                    </label>
                    <input
                      id="bag-date"
                      type="date"
                      value={customer.eventOrDeliveryDate}
                      onChange={(e) =>
                        setCustomer({ ...customer, eventOrDeliveryDate: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#C4DDF0] bg-white px-3 py-2 text-sm text-[#3B2113] focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="bag-address"
                      className="block text-xs font-medium text-[#5C331C] mb-1"
                    >
                      City / Delivery Address
                    </label>
                    <input
                      id="bag-address"
                      type="text"
                      value={customer.addressOrVenue}
                      onChange={(e) =>
                        setCustomer({ ...customer, addressOrVenue: e.target.value })
                      }
                      placeholder="Area, city & pin code"
                      className="w-full rounded-lg border border-[#C4DDF0] bg-white px-3 py-2 text-sm text-[#3B2113] placeholder:text-[#6E5242]/60 focus:border-[#0284C7] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bag-notes"
                    className="block text-xs font-medium text-[#5C331C] mb-1"
                  >
                    Custom Requests (optional)
                  </label>
                  <textarea
                    id="bag-notes"
                    rows={2}
                    value={customer.notes}
                    onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                    placeholder="Portrait initials, cone tip preference, or venue timing..."
                    className="w-full rounded-lg border border-[#C4DDF0] bg-white px-3 py-2 text-sm text-[#3B2113] placeholder:text-[#6E5242]/60 focus:border-[#0284C7] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#991B1B]">
                    {formError}
                  </p>
                )}

                {dispatched && (
                  <div className="rounded-lg border border-[#0284C7]/40 bg-[#E6F2FA] px-3 py-2 text-xs text-[#3B2113]">
                    Order <strong className="tabular-nums">{orderRef}</strong> prepared for WhatsApp.
                    Send the pre-filled message in your WhatsApp window to confirm with Syeda.
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#C4DDF0] bg-[#F4F9FC] px-6 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#5C331C]">Estimated Subtotal</span>
              <span className="text-lg font-bold tabular-nums text-[#3B2113]">
                {formatINR(subtotal)}
              </span>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#5C331C] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#3B2113] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Order to WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C4DDF0] bg-white px-4 py-3 text-xs font-semibold text-[#3B2113] cursor-pointer hover:bg-[#E6F2FA]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#0369A1]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#6E5242]">
              <span>Direct Owner WhatsApp: {OWNER_DISPLAY_PHONE}</span>
              <button
                type="button"
                onClick={onClearBag}
                className="underline hover:text-[#3B2113] cursor-pointer"
              >
                Clear Bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
