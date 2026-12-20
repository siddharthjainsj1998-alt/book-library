// Generates an aesthetic high-resolution 1080x1350 quote postcard PNG entirely client-side.

function wrapLines(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function downloadQuotePostcard({ quote, title, author }) {
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep Plum editorial background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#55324C');
  bg.addColorStop(0.55, '#3E2237');
  bg.addColorStop(1, '#281423');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft Pistachio ambient glow halo
  const halo = ctx.createRadialGradient(width * 0.25, height * 0.2, 40, width * 0.25, height * 0.2, 560);
  halo.addColorStop(0, 'rgba(214, 231, 195, 0.22)');
  halo.addColorStop(1, 'rgba(214, 231, 195, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);

  // Delicate cream inner frame
  ctx.strokeStyle = 'rgba(214, 231, 195, 0.38)';
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 58, width - 116, height - 116);

  ctx.strokeStyle = 'rgba(250, 246, 248, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  // Header brand wordmark
  ctx.fillStyle = '#D6E7C3';
  ctx.font = '600 28px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('B O O K H E A R T .   A R C H I V E', width / 2, 165);

  // Big decorative quote mark
  ctx.fillStyle = 'rgba(214, 231, 195, 0.4)';
  ctx.font = 'italic 700 180px Georgia, serif';
  ctx.fillText('“', width / 2, 370);

  // Wrapped quote copy
  ctx.fillStyle = '#FAF6F8';
  const fontSize = quote.length > 150 ? 44 : quote.length > 90 ? 52 : 60;
  ctx.font = `italic 500 ${fontSize}px Georgia, serif`;
  const lines = wrapLines(ctx, quote, width - 260);
  const lineH = fontSize * 1.44;
  const blockH = lines.length * lineH;
  const startY = Math.max(460, (height - blockH) / 2 + 20);
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineH);
  });

  // Divider star ornament
  const divY = Math.min(height - 320, startY + blockH + 54);
  ctx.strokeStyle = 'rgba(214, 231, 195, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, divY);
  ctx.lineTo(width / 2 - 26, divY);
  ctx.moveTo(width / 2 + 26, divY);
  ctx.lineTo(width / 2 + 120, divY);
  ctx.stroke();

  ctx.fillStyle = '#D6E7C3';
  ctx.font = '32px Georgia, serif';
  ctx.fillText('✦', width / 2, divY + 11);

  // Title & author
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 38px Georgia, serif';
  ctx.fillText(title, width / 2, divY + 78);

  ctx.fillStyle = '#D6E7C3';
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText(`by ${author}`, width / 2, divY + 124);

  // Bottom colophon signature
  ctx.fillStyle = 'rgba(250, 246, 248, 0.55)';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('Curated on bookheart.  ·  Siddharth Jain', width / 2, height - 118);

  const link = document.createElement('a');
  const slug = (title || 'bookheart').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);
  link.download = `quote-${slug}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
