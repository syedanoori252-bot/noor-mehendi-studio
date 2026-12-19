import { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import {
  BRAND_HANDLE,
  BRAND_NAME,
  OWNER_DISPLAY_PHONE,
  buildCustomBookingMessage,
  buildWhatsAppLink,
} from '../utils/whatsapp';

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    eventDate: '',
    cityVenue: '',
    occasionType: 'Bridal Mehendi',
    designStyle: 'Rajasthani Heritage Bridal',
    guestHands: 1,
    notes: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedMessage = buildCustomBookingMessage(formData);
  const whatsappUrl = buildWhatsAppLink(formattedMessage);

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.eventDate.trim()) {
      setError('Please enter your name, contact number, and preferred event date.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
      <div className="max-w-2xl space-y-2 border-b border-[#C4DDF0] pb-8">
        <p className="text-xs font-medium text-[#0369A1]">Direct Studio Desk</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-[#3B2113] sm:text-5xl">
          Book Your Ceremony &amp; Consult
        </h1>
        <p className="text-base leading-relaxed text-[#5C331C]">
          Reserve wedding dates, request custom portrait designs, or arrange bulk organic cone
          shipments directly with {BRAND_NAME} on WhatsApp.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Info & Stain Care FAQ */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#C4DDF0] bg-[#E6F2FA] p-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#3B2113]">
              Direct Owner Contact
            </h2>
            <dl className="space-y-3 text-sm text-[#5C331C]">
              <div>
                <dt className="text-xs text-[#6E5242]">Studio Brand</dt>
                <dd className="font-semibold text-[#3B2113]">
                  {BRAND_NAME} ({BRAND_HANDLE})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6E5242]">WhatsApp Booking &amp; Orders</dt>
                <dd className="font-semibold tabular-nums text-[#3B2113]">
                  {OWNER_DISPLAY_PHONE}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6E5242]">Consultation Hours</dt>
                <dd className="font-medium text-[#3B2113]">
                  Tuesday – Sunday · 10:00 AM – 8:00 PM IST
                </dd>
              </div>
            </dl>
            <div className="pt-2">
              <a
                href={buildWhatsAppLink(
                  `Hello ${BRAND_NAME}, I would like to chat directly regarding a mehendi booking.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#5C331C] px-4 py-3 text-xs font-semibold text-white hover:bg-[#3B2113]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat Now on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#C4DDF0] bg-white p-7 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#3B2113]">
              25-Year Stain Care Advice
            </h2>
            <ul className="space-y-3 text-sm text-[#5C331C]">
              <li>
                <strong className="text-[#3B2113]">48-Hour Peak:</strong> Organic henna starts
                bright tangerine and matures into rich espresso mahogany 36–48 hours after paste
                removal.
              </li>
              <li>
                <strong className="text-[#3B2113]">No Water Wash:</strong> Scrape off dry paste
                using our Clove &amp; Eucalyptus oil instead of washing with soap for the first 12
                hours.
              </li>
              <li>
                <strong className="text-[#3B2113]">Advance Dates:</strong> Bridal dates during peak
                wedding seasons should be reserved 6–12 weeks ahead.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Interactive Booking Form */}
        <div className="rounded-2xl border border-[#C4DDF0] bg-white p-7 sm:p-9 lg:col-span-7">
          <h2 className="font-display text-2xl font-bold text-[#3B2113]">
            Send Inquiry to WhatsApp
          </h2>
          <p className="mt-1 text-sm text-[#6E5242]">
            Fill out your event preferences to generate an instant structured message to{' '}
            <span className="tabular-nums font-semibold text-[#3B2113]">
              {OWNER_DISPLAY_PHONE}
            </span>
            .
          </p>

          <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => {
                    setError('');
                    setFormData({ ...formData, fullName: e.target.value });
                  }}
                  placeholder="Bride or host name"
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3.5 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => {
                    setError('');
                    setFormData({ ...formData, phone: e.target.value });
                  }}
                  placeholder="+91 ..."
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3.5 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  Ceremony / Event Date *
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) => {
                    setError('');
                    setFormData({ ...formData, eventDate: e.target.value });
                  }}
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3.5 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-venue"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  City &amp; Venue
                </label>
                <input
                  id="booking-venue"
                  type="text"
                  value={formData.cityVenue}
                  onChange={(e) => setFormData({ ...formData, cityVenue: e.target.value })}
                  placeholder="City, hotel or home venue"
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3.5 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="booking-occasion"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  Occasion
                </label>
                <select
                  id="booking-occasion"
                  value={formData.occasionType}
                  onChange={(e) => setFormData({ ...formData, occasionType: e.target.value })}
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                >
                  <option>Bridal Mehendi</option>
                  <option>Nikah / Engagement</option>
                  <option>Sangeet &amp; Guests</option>
                  <option>Festive (Eid / Karwa Chauth)</option>
                  <option>Bulk Organic Cones</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-style"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  Preferred Style
                </label>
                <select
                  id="booking-style"
                  value={formData.designStyle}
                  onChange={(e) => setFormData({ ...formData, designStyle: e.target.value })}
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                >
                  <option>Rajasthani Heritage Bridal</option>
                  <option>Indo-Arabic Floral Trail</option>
                  <option>Lotus Mandala &amp; Minimal</option>
                  <option>Custom Portrait / Story</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-hands"
                  className="block text-xs font-semibold text-[#3B2113] mb-1.5"
                >
                  Guest Hands
                </label>
                <input
                  id="booking-hands"
                  type="number"
                  min={1}
                  max={200}
                  value={formData.guestHands}
                  onChange={(e) =>
                    setFormData({ ...formData, guestHands: Math.max(1, Number(e.target.value)) })
                  }
                  className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3.5 py-2.5 text-sm tabular-nums text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold text-[#3B2113] mb-1.5"
              >
                Design Notes or Questions
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Share portrait ideas, lehenga colors, or timing details..."
                className="w-full rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-3.5 py-2.5 text-sm text-[#3B2113] focus:border-[#0284C7] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#991B1B]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0369A1] px-5 py-3 text-xs font-semibold text-white cursor-pointer hover:bg-[#0284C7]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Prepare WhatsApp Inquiry</span>
              </button>

              {submitted && (
                <>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#5C331C] px-5 py-3 text-xs font-semibold text-white hover:bg-[#3B2113]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Open WhatsApp ({OWNER_DISPLAY_PHONE})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#C4DDF0] bg-[#F4F9FC] px-4 py-3 text-xs font-semibold text-[#3B2113] cursor-pointer hover:bg-[#E6F2FA]"
                  >
                    {copied ? <Check className="h-4 w-4 text-[#0369A1]" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'Copied' : 'Copy Message'}</span>
                  </button>
                </>
              )}
            </div>

            {submitted && (
              <div className="mt-4 rounded-xl border border-[#C4DDF0] bg-[#F4F9FC] p-4">
                <p className="text-xs font-semibold text-[#0369A1] mb-2">
                  Ready to Send — Click &ldquo;Open WhatsApp&rdquo; above:
                </p>
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#5C331C]">
                  {formattedMessage}
                </pre>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
