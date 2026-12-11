import { GOLDEN_XIV_CARD } from '../data/cards';

/**
 * Generates and downloads a high-resolution collector PNG of THE GOLDEN XIV card
 * using an offscreen HTML5 Canvas so it works cleanly offline and without external assets.
 */
export function downloadGoldenCardPng(completedAt) {
  const width = 1080;
  const height = 1520;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Base obsidian background
  ctx.fillStyle = '#080808';
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(245, 196, 0, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= width; x += 72) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y <= height; y += 72) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Outer card surface with metallic gold radial depth
  const pad = 64;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;

  const cardGrad = ctx.createLinearGradient(pad, pad, width - pad, height - pad);
  cardGrad.addColorStop(0, '#1B1609');
  cardGrad.addColorStop(0.35, '#13110C');
  cardGrad.addColorStop(0.7, '#221B09');
  cardGrad.addColorStop(1, '#0F0E0A');

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(pad, pad + 32);
  ctx.lineTo(pad + 32, pad);
  ctx.lineTo(width - pad - 180, pad);
  ctx.lineTo(width - pad - 144, pad + 36);
  ctx.lineTo(width - pad, pad + 36);
  ctx.lineTo(width - pad, height - pad - 32);
  ctx.lineTo(width - pad - 32, height - pad);
  ctx.lineTo(pad, height - pad);
  ctx.closePath();
  ctx.fillStyle = cardGrad;
  ctx.fill();

  // Metallic gold stroke
  const borderGrad = ctx.createLinearGradient(pad, pad, width - pad, height - pad);
  borderGrad.addColorStop(0, '#FFE082');
  borderGrad.addColorStop(0.45, '#F5C400');
  borderGrad.addColorStop(0.8, '#B89A55');
  borderGrad.addColorStop(1, '#FFE082');
  ctx.lineWidth = 4;
  ctx.strokeStyle = borderGrad;
  ctx.stroke();

  // Holographic diagonal sheen ribbons
  ctx.clip();
  const sheen = ctx.createLinearGradient(0, 220, width, 960);
  sheen.addColorStop(0, 'rgba(255, 224, 130, 0)');
  sheen.addColorStop(0.42, 'rgba(245, 196, 0, 0.11)');
  sheen.addColorStop(0.5, 'rgba(255, 224, 130, 0.22)');
  sheen.addColorStop(0.58, 'rgba(245, 196, 0, 0.08)');
  sheen.addColorStop(1, 'rgba(255, 224, 130, 0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(pad, pad, cardW, cardH);
  ctx.restore();

  // Inner frame
  ctx.strokeStyle = 'rgba(245, 196, 0, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad + 32, pad + 72, cardW - 64, cardH - 104);

  // Header labels
  ctx.fillStyle = '#F5C400';
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillText('SAXA XIV · LEGACY EDITION', pad + 60, pad + 124);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFE082';
  ctx.fillText('LEGENDARY · XIV / XIV', width - pad - 60, pad + 124);
  ctx.textAlign = 'left';

  // Center Monogram Emblem
  const cx = width / 2;
  const cy = 540;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#F5C400';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 175, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 224, 130, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 145, 0, Math.PI * 2);
  ctx.stroke();

  // Diamond frame
  ctx.beginPath();
  ctx.moveTo(0, -196);
  ctx.lineTo(196, 0);
  ctx.lineTo(0, 196);
  ctx.lineTo(-196, 0);
  ctx.closePath();
  ctx.stroke();

  ctx.fillStyle = '#FFE082';
  ctx.textAlign = 'center';
  ctx.font = '700 66px "Space Grotesk", sans-serif';
  ctx.fillText('SAXA', 0, -12);
  ctx.fillStyle = '#F5C400';
  ctx.font = '700 84px "Space Grotesk", sans-serif';
  ctx.fillText('XIV', 0, 74);
  ctx.restore();

  // Title & Subtitle
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFE082';
  ctx.font = '700 64px "Space Grotesk", sans-serif';
  ctx.fillText(GOLDEN_XIV_CARD.title, cx, 855);

  ctx.fillStyle = '#F5C400';
  ctx.font = 'italic 42px "Instrument Serif", Georgia, serif';
  ctx.fillText(GOLDEN_XIV_CARD.subtitle, cx, 920);

  // Horizontal divider
  ctx.strokeStyle = 'rgba(245, 196, 0, 0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 220, 968);
  ctx.lineTo(cx + 220, 968);
  ctx.stroke();

  // Quote Message (wrapped)
  ctx.fillStyle = '#F5F5F5';
  ctx.font = '400 32px Inter, sans-serif';
  ctx.fillText('“Every experience shapes who we become.', cx, 1045);
  ctx.fillText('Thank you for exploring mine.”', cx, 1094);

  // Signature
  ctx.fillStyle = '#FFE082';
  ctx.font = '600 34px "Space Grotesk", sans-serif';
  ctx.fillText(GOLDEN_XIV_CARD.owner, cx, 1190);

  // Collector footer
  const formattedDate = completedAt
    ? new Date(completedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });

  ctx.fillStyle = '#B89A55';
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.fillText(`COLLECTOR EDITION  ·  UNLOCKED ${formattedDate.toUpperCase()}`, cx, 1340);

  ctx.fillStyle = '#A0A0A0';
  ctx.font = '400 18px "IBM Plex Mono", monospace';
  ctx.fillText('14 / 14 EXPERIENCES COLLECTED', cx, 1384);

  // Export download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'SAXA-XIV-Golden-Card.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
