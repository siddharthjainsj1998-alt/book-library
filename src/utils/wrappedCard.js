// Generates a shareable 1080x1350 bookheart. Wrapped PNG poster entirely client-side.

export function downloadWrappedCard({
  totalRead,
  totalPages,
  topAuthor,
  topAuthorCount,
  topGenre,
  shortestBook,
  longestBook
}) {
  const w = 1080;
  const h = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Velvet plum gradient backdrop
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#55324C');
  bg.addColorStop(0.5, '#3A1F34');
  bg.addColorStop(1, '#20101D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Pistachio ambient glow
  const glow = ctx.createRadialGradient(w * 0.78, h * 0.2, 40, w * 0.78, h * 0.2, 520);
  glow.addColorStop(0, 'rgba(214, 231, 195, 0.26)');
  glow.addColorStop(1, 'rgba(214, 231, 195, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Inner frame
  ctx.strokeStyle = 'rgba(214, 231, 195, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(54, 54, w - 108, h - 108);

  // Header
  ctx.fillStyle = '#D6E7C3';
  ctx.textAlign = 'center';
  ctx.font = '700 28px "DM Sans", sans-serif';
  ctx.fillText('B O O K H E A R T .   W R A P P E D   2 0 2 6', w / 2, 148);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'italic 700 62px Georgia, serif';
  ctx.fillText('My Year in Books', w / 2, 232);

  // Big hero stat
  ctx.fillStyle = '#D6E7C3';
  ctx.font = '700 180px Georgia, serif';
  ctx.fillText(`${totalRead}`, w / 2, 430);

  ctx.fillStyle = '#FAF6F8';
  ctx.font = '600 32px "DM Sans", sans-serif';
  ctx.fillText('BOOKS FINISHED', w / 2, 488);

  ctx.fillStyle = 'rgba(250, 246, 248, 0.8)';
  ctx.font = 'italic 30px Georgia, serif';
  ctx.fillText(`${totalPages.toLocaleString()} serene pages turned`, w / 2, 540);

  // Metric pills
  const drawRow = (y, label, value) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.roundRect(120, y, w - 240, 126, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(214, 231, 195, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#D6E7C3';
    ctx.font = '700 22px "DM Sans", sans-serif';
    ctx.fillText(label.toUpperCase(), 160, y + 48);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 34px Georgia, serif';
    ctx.fillText(value, 160, y + 94);
  };

  drawRow(600, 'Most-Read Author', `${topAuthor} (${topAuthorCount} books)`);
  drawRow(750, 'Favorite Genre', topGenre);
  drawRow(900, 'Shortest Read', `${shortestBook?.title || '—'} (${shortestBook?.pages || 0} pp.)`);
  drawRow(1050, 'Longest Read', `${longestBook?.title || '—'} (${longestBook?.pages || 0} pp.)`);

  // Signed colophon
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(214, 231, 195, 0.82)';
  ctx.font = 'italic 28px Georgia, serif';
  ctx.fillText('Ex Libris  ·  Siddharth Jain', w / 2, 1244);

  const link = document.createElement('a');
  link.download = 'bookheart-wrapped-2026.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}
