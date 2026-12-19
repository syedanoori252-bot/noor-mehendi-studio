import { CustomerOrderInfo, OrderBagItem } from '../types';

export const OWNER_WHATSAPP_NUMBER = '919100911737';
export const OWNER_DISPLAY_PHONE = '+91 9100911737';
export const BRAND_HANDLE = '@syedaheenaartist';
export const BRAND_NAME = 'Syeda Henna Artist';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildBagWhatsAppMessage(
  items: OrderBagItem[],
  customer: CustomerOrderInfo,
  orderRef: string
): string {
  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const lines: string[] = [
    `Assalamu Alaikum / Hello ${BRAND_NAME},`,
    `I would like to place an order (${orderRef}):`,
    '',
    '*Order Items:*',
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.variantLabel}) x${item.quantity} — ${formatINR(
          item.unitPrice * item.quantity
        )}`
    ),
    '',
    `*Estimated Total:* ${formatINR(total)}`,
  ];

  if (customer.name.trim()) {
    lines.push('', '*Customer & Event Details:*');
    lines.push(`Name: ${customer.name.trim()}`);
  }
  if (customer.phone.trim()) {
    lines.push(`Phone: ${customer.phone.trim()}`);
  }
  if (customer.eventOrDeliveryDate.trim()) {
    lines.push(`Date: ${customer.eventOrDeliveryDate.trim()}`);
  }
  if (customer.addressOrVenue.trim()) {
    lines.push(`Venue / Delivery Address: ${customer.addressOrVenue.trim()}`);
  }
  if (customer.notes.trim()) {
    lines.push(`Notes: ${customer.notes.trim()}`);
  }

  lines.push('', `Sent via ${BRAND_HANDLE} website`);
  return lines.join('\n');
}

export function buildQuickItemWhatsAppUrl(params: {
  title: string;
  variantLabel: string;
  price: number;
  type: 'service' | 'product' | 'design';
  extraNote?: string;
}): string {
  const { title, variantLabel, price, type, extraNote } = params;
  const header =
    type === 'design'
      ? `Hello ${BRAND_NAME}, I would like to request a quote for this mehendi design:`
      : type === 'service'
      ? `Hello ${BRAND_NAME}, I would like to book this mehendi package:`
      : `Hello ${BRAND_NAME}, I would like to order this henna product:`;

  const lines = [header, '', `*Item:* ${title}`, `*Option:* ${variantLabel}`];
  if (price > 0) {
    lines.push(`*Price:* ${formatINR(price)}`);
  }
  if (extraNote) {
    lines.push(`*Details:* ${extraNote}`);
  }
  lines.push('', `Please share availability and confirmation. (${BRAND_HANDLE})`);

  return buildWhatsAppLink(lines.join('\n'));
}

export interface CustomBookingPayload {
  fullName: string;
  phone: string;
  eventDate: string;
  cityVenue: string;
  occasionType: string;
  designStyle: string;
  guestHands: number;
  notes: string;
}

export function buildCustomBookingMessage(payload: CustomBookingPayload): string {
  return [
    `Hello ${BRAND_NAME},`,
    'I would like to book a Mehendi consultation / appointment:',
    '',
    `*Client Name:* ${payload.fullName}`,
    `*Contact Number:* ${payload.phone}`,
    `*Event Date:* ${payload.eventDate}`,
    `*Location / Venue:* ${payload.cityVenue}`,
    `*Occasion:* ${payload.occasionType}`,
    `*Preferred Style:* ${payload.designStyle}`,
    `*Estimated Guest Hands:* ${payload.guestHands}`,
    payload.notes.trim() ? `*Special Requests:* ${payload.notes.trim()}` : '',
    '',
    `Sent from ${BRAND_HANDLE} booking desk.`,
  ]
    .filter(Boolean)
    .join('\n');
}
