const fs = require('fs');
const { createCanvas } = require('canvas');

function createIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  
  // Background gradient
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  
  // Draw rounded rectangle background
  ctx.fillStyle = gradient;
  const radius = size * 0.15;
  ctx.beginPath();
  ctx.moveTo(radius, 0);
  ctx.lineTo(size - radius, 0);
  ctx.quadraticCurveTo(size, 0, size, radius);
  ctx.lineTo(size, size - radius);
  ctx.quadraticCurveTo(size, size, size - radius, size);
  ctx.lineTo(radius, size);
  ctx.quadraticCurveTo(0, size, 0, size - radius);
  ctx.lineTo(0, radius);
  ctx.quadraticCurveTo(0, 0, radius, 0);
  ctx.closePath();
  ctx.fill();
  
  // Draw link icon
  ctx.strokeStyle = 'white';
  ctx.lineWidth = size * 0.08;
  ctx.lineCap = 'round';
  
  // Draw chain links
  const centerX = size / 2;
  const centerY = size / 2;
  const linkSize = size * 0.25;
  
  // Left link
  ctx.beginPath();
  ctx.arc(centerX - linkSize * 0.5, centerY, linkSize * 0.4, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  
  // Right link
  ctx.beginPath();
  ctx.arc(centerX + linkSize * 0.5, centerY, linkSize * 0.4, Math.PI * 1.5, Math.PI * 0.5);
  ctx.stroke();
  
  // Center connection
  ctx.beginPath();
  ctx.moveTo(centerX - linkSize * 0.5, centerY - linkSize * 0.4);
  ctx.lineTo(centerX + linkSize * 0.5, centerY - linkSize * 0.4);
  ctx.moveTo(centerX - linkSize * 0.5, centerY + linkSize * 0.4);
  ctx.lineTo(centerX + linkSize * 0.5, centerY + linkSize * 0.4);
  ctx.stroke();
  
  // Save as PNG
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(`icon${size}.png`, buffer);
  console.log(`Created icon${size}.png`);
}

// Generate all icon sizes
createIcon(16);
createIcon(48);
createIcon(128);

console.log('All icons generated successfully!');