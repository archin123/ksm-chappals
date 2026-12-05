import { Order } from '@/types';

const SHOP_PHONE = '9791349295';
const LOGO_PATH = '/images/ksm-logo.png';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width <= maxWidth) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines.length ? lines : [''];
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })} • ${d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })}`;
}

export async function generateEBillBlob(order: Order): Promise<Blob> {
  const scale = 2;
  const width = 560;
  const pad = 32;
  const contentWidth = width - pad * 2;

  // Pre-measure dynamic height using an offscreen canvas context
  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d')!;
  mCtx.font = '600 13px system-ui, -apple-system, sans-serif';

  const addressText = `${order.address}, ${order.city}, ${order.state} - ${order.pincode}`;
  const addressLines = wrapText(mCtx, addressText, contentWidth - 16);

  const itemLayouts = order.items.map((item) => {
    const variant = [
      item.size ? `Size: ${item.size}` : '',
      item.colour ? `Colour: ${item.colour}` : '',
    ]
      .filter(Boolean)
      .join(' • ');
    mCtx.font = '700 13px system-ui, -apple-system, sans-serif';
    const nameLines = wrapText(mCtx, item.product_name, 250);
    const height = Math.max(36, nameLines.length * 17 + (variant ? 16 : 0) + 12);
    return { item, nameLines, variant, height };
  });

  const itemsTotalHeight = itemLayouts.reduce((sum, l) => sum + l.height, 0);
  const discountHeight = order.retail_discount > 0 ? 24 : 0;
  const utrHeight = order.utr_number ? 20 : 0;

  const totalHeight =
    155 + // Header with logo & shop info
    85 + // E-Bill title & order meta
    50 +
    addressLines.length * 17 + // Customer info
    36 + // Table header
    itemsTotalHeight +
    130 +
    discountHeight +
    utrHeight + // Totals & payment
    105; // Thank you footer

  const canvas = document.createElement('canvas');
  canvas.width = width * scale;
  canvas.height = totalHeight * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);

  // White background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, totalHeight);

  // Top brand accent bar
  ctx.fillStyle = '#c8102e';
  ctx.fillRect(0, 0, width, 8);

  // Header: Logo + Shop Details
  const logo = await loadImage(LOGO_PATH);
  let y = 28;

  if (logo) {
    ctx.drawImage(logo, pad, y, 64, 64);
  } else {
    ctx.fillStyle = '#fef2f2';
    ctx.fillRect(pad, y, 64, 64);
    ctx.fillStyle = '#c8102e';
    ctx.font = '900 18px system-ui, -apple-system, sans-serif';
    ctx.fillText('KSM', pad + 12, y + 38);
  }

  const textX = pad + 78;
  ctx.fillStyle = '#111827';
  ctx.font = '900 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('KSM CHAPPALS', textX, y + 22);

  ctx.fillStyle = '#4b5563';
  ctx.font = '600 12px system-ui, -apple-system, sans-serif';
  ctx.fillText("Pollachi's Trusted Footwear Shop • 25 Years of Trust", textX, y + 40);
  ctx.fillText('Pollachi, Tamil Nadu - 642001', textX, y + 56);

  ctx.fillStyle = '#c8102e';
  ctx.font = '800 13px system-ui, -apple-system, sans-serif';
  ctx.fillText(`Ph / WhatsApp: ${SHOP_PHONE}`, textX, y + 74);

  // E-BILL badge on top right
  ctx.fillStyle = '#111827';
  ctx.fillRect(width - pad - 86, y + 2, 86, 26);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 12px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('E-BILL', width - pad - 43, y + 19);
  ctx.textAlign = 'left';

  y += 96;

  // Divider
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - pad, y);
  ctx.stroke();

  y += 20;

  // Bill Metadata Box
  ctx.fillStyle = '#f9fafb';
  ctx.fillRect(pad, y, contentWidth, 56);
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad, y, contentWidth, 56);

  ctx.fillStyle = '#6b7280';
  ctx.font = '700 10px system-ui, -apple-system, sans-serif';
  ctx.fillText('BILL / ORDER NO', pad + 12, y + 18);
  ctx.fillText('DATE & TIME', pad + 210, y + 18);
  ctx.fillText('PAYMENT', pad + 390, y + 18);

  ctx.fillStyle = '#111827';
  ctx.font = '800 13px monospace';
  ctx.fillText(order.order_number, pad + 12, y + 38);

  ctx.font = '600 12px system-ui, -apple-system, sans-serif';
  ctx.fillText(formatDate(order.created_at), pad + 210, y + 38);

  ctx.fillStyle =
    order.payment_status === 'Payment Confirmed' ? '#047857' : '#b45309';
  ctx.font = '800 11px system-ui, -apple-system, sans-serif';
  const shortPay =
    order.payment_status === 'Payment Confirmed'
      ? 'PAID (UPI)'
      : order.payment_status === 'Payment Confirmation Pending'
      ? 'VERIFYING'
      : 'PENDING';
  ctx.fillText(shortPay, pad + 390, y + 38);

  y += 72;

  // Billed To
  ctx.fillStyle = '#6b7280';
  ctx.font = '800 10px system-ui, -apple-system, sans-serif';
  ctx.fillText('BILLED TO:', pad, y);
  y += 18;

  ctx.fillStyle = '#111827';
  ctx.font = '800 14px system-ui, -apple-system, sans-serif';
  ctx.fillText(`${order.customer_name}   •   Ph: ${order.phone}`, pad, y);
  y += 18;

  ctx.fillStyle = '#4b5563';
  ctx.font = '500 12px system-ui, -apple-system, sans-serif';
  for (const line of addressLines) {
    ctx.fillText(line, pad, y);
    y += 17;
  }

  y += 12;

  // Items Table Header
  ctx.fillStyle = '#111827';
  ctx.fillRect(pad, y, contentWidth, 28);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 11px system-ui, -apple-system, sans-serif';
  ctx.fillText('ITEM DESCRIPTION', pad + 10, y + 18);
  ctx.textAlign = 'center';
  ctx.fillText('QTY', pad + 300, y + 18);
  ctx.textAlign = 'right';
  ctx.fillText('RATE', pad + 395, y + 18);
  ctx.fillText('AMOUNT', width - pad - 10, y + 18);
  ctx.textAlign = 'left';

  y += 28;

  // Items Rows
  itemLayouts.forEach((layout, idx) => {
    if (idx % 2 === 1) {
      ctx.fillStyle = '#f9fafb';
      ctx.fillRect(pad, y, contentWidth, layout.height);
    }

    let rowY = y + 18;
    ctx.fillStyle = '#111827';
    ctx.font = '700 13px system-ui, -apple-system, sans-serif';
    for (const line of layout.nameLines) {
      ctx.fillText(line, pad + 10, rowY);
      rowY += 17;
    }

    if (layout.variant) {
      ctx.fillStyle = '#6b7280';
      ctx.font = '500 11px system-ui, -apple-system, sans-serif';
      ctx.fillText(layout.variant, pad + 10, rowY - 2);
    }

    ctx.fillStyle = '#111827';
    ctx.font = '700 13px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(layout.item.quantity), pad + 300, y + 20);

    ctx.textAlign = 'right';
    ctx.font = '600 12px system-ui, -apple-system, sans-serif';
    ctx.fillText(`₹${layout.item.unit_price}`, pad + 395, y + 20);

    ctx.font = '800 13px system-ui, -apple-system, sans-serif';
    ctx.fillText(
      `₹${(layout.item.unit_price * layout.item.quantity).toLocaleString('en-IN')}`,
      width - pad - 10,
      y + 20
    );
    ctx.textAlign = 'left';

    ctx.strokeStyle = '#f3f4f6';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, y + layout.height);
    ctx.lineTo(width - pad, y + layout.height);
    ctx.stroke();

    y += layout.height;
  });

  y += 16;

  // Totals Section
  const labelX = width - pad - 210;
  const valX = width - pad - 10;

  ctx.fillStyle = '#4b5563';
  ctx.font = '600 13px system-ui, -apple-system, sans-serif';
  ctx.fillText('Subtotal', labelX, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#111827';
  ctx.fillText(`₹${order.subtotal.toLocaleString('en-IN')}`, valX, y);
  ctx.textAlign = 'left';
  y += 22;

  if (order.retail_discount > 0) {
    ctx.fillStyle = '#047857';
    ctx.font = '600 13px system-ui, -apple-system, sans-serif';
    ctx.fillText('Retail Discount', labelX, y);
    ctx.textAlign = 'right';
    ctx.fillText(`-₹${order.retail_discount.toLocaleString('en-IN')}`, valX, y);
    ctx.textAlign = 'left';
    y += 22;
  }

  const deliveryLabel =
    order.delivery_charge !== null
      ? order.delivery_charge === 0
        ? 'FREE'
        : `₹${order.delivery_charge.toLocaleString('en-IN')}`
      : 'To be confirmed';

  ctx.fillStyle = '#4b5563';
  ctx.font = '600 13px system-ui, -apple-system, sans-serif';
  ctx.fillText('Delivery Charge', labelX, y);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#111827';
  ctx.fillText(deliveryLabel, valX, y);
  ctx.textAlign = 'left';
  y += 18;

  // Grand Total Bar
  ctx.fillStyle = '#fef2f2';
  ctx.fillRect(labelX - 10, y, 220, 38);
  ctx.strokeStyle = '#fecaca';
  ctx.strokeRect(labelX - 10, y, 220, 38);

  ctx.fillStyle = '#111827';
  ctx.font = '800 14px system-ui, -apple-system, sans-serif';
  ctx.fillText('GRAND TOTAL', labelX, y + 24);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#c8102e';
  ctx.font = '900 18px system-ui, -apple-system, sans-serif';
  ctx.fillText(`₹${order.total.toLocaleString('en-IN')}`, valX, y + 25);
  ctx.textAlign = 'left';
  y += 48;

  if (order.utr_number) {
    ctx.fillStyle = '#6b7280';
    ctx.font = '600 11px monospace';
    ctx.fillText(`UPI Ref / UTR: ${order.utr_number}`, pad, y);
    y += 20;
  }

  // Footer Divider
  y += 12;
  ctx.strokeStyle = '#d1d5db';
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(pad, y);
  ctx.lineTo(width - pad, y);
  ctx.stroke();
  ctx.setLineDash([]);

  y += 28;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#c8102e';
  ctx.font = '900 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Thank You! Visit Again!', width / 2, y);

  y += 20;
  ctx.fillStyle = '#4b5563';
  ctx.font = '600 12px system-ui, -apple-system, sans-serif';
  ctx.fillText(
    `KSM Chappals, Pollachi • For Orders & Support: ${SHOP_PHONE}`,
    width / 2,
    y
  );

  y += 18;
  ctx.fillStyle = '#9ca3af';
  ctx.font = '500 10px system-ui, -apple-system, sans-serif';
  ctx.fillText('This is a computer-generated E-Bill.', width / 2, y);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to generate E-Bill image'));
      },
      'image/png',
      1.0
    );
  });
}

export async function downloadEBill(order: Order): Promise<void> {
  const blob = await generateEBillBlob(order);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `KSM-EBill-${order.order_number}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function buildCustomerEBillWhatsAppUrl(order: Order): string {
  const digits = order.phone.replace(/\D/g, '');
  const customerPhone = digits.startsWith('91') && digits.length > 10 ? digits : `91${digits.slice(-10)}`;

  const itemsText = order.items
    .map(
      (item) =>
        `• ${item.product_name}${item.size ? ` (Sz: ${item.size})` : ''}${
          item.colour ? ` (${item.colour})` : ''
        } x ${item.quantity} = ₹${item.unit_price * item.quantity}`
    )
    .join('\n');

  const deliveryText =
    order.delivery_charge !== null
      ? order.delivery_charge === 0
        ? 'FREE'
        : `₹${order.delivery_charge}`
      : 'To be confirmed';

  const message = `*KSM CHAPPALS — E-BILL*
Pollachi, Tamil Nadu | Ph: ${SHOP_PHONE}
━━━━━━━━━━━━━━━━━━━━
*Bill / Order No:* ${order.order_number}
*Date:* ${new Date(order.created_at).toLocaleDateString('en-IN')}
*Customer:* ${order.customer_name}
*Phone:* ${order.phone}

*Items:*
${itemsText}

*Subtotal:* ₹${order.subtotal}${
    order.retail_discount > 0 ? `\n*Retail Discount:* -₹${order.retail_discount}` : ''
  }
*Delivery:* ${deliveryText}
*Grand Total:* ₹${order.total}
*Payment Status:* ${order.payment_status}
━━━━━━━━━━━━━━━━━━━━
*Thank You! Visit Again!*
For queries, call/WhatsApp: ${SHOP_PHONE}`;

  return `https://wa.me/${customerPhone}?text=${encodeURIComponent(message)}`;
}

export async function sendEBillToCustomer(
  order: Order
): Promise<'shared' | 'downloaded_and_opened'> {
  const blob = await generateEBillBlob(order);
  const file = new File([blob], `KSM-EBill-${order.order_number}.png`, {
    type: 'image/png',
  });

  // Use native Web Share API with file attachment when supported (e.g. mobile)
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: `KSM Chappals E-Bill #${order.order_number}`,
        text: `Thank you for shopping with KSM Chappals (Ph: ${SHOP_PHONE})! Here is your E-Bill for Order #${order.order_number}. Thank You! Visit Again!`,
        files: [file],
      });
      return 'shared';
    } catch {
      // Fall back to download + WhatsApp web link if user cancels or share fails
    }
  }

  // Download the E-Bill PNG and open customer's WhatsApp chat
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `KSM-EBill-${order.order_number}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  const waUrl = buildCustomerEBillWhatsAppUrl(order);
  window.open(waUrl, '_blank', 'noopener,noreferrer');
  return 'downloaded_and_opened';
}
