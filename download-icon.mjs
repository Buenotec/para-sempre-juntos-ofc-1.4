import fs from 'fs';
import path from 'path';

const url = 'https://raw.githubusercontent.com/Buenotec/vivi-eu/ff17d2d6b605eaf00fde506e46607d08915ed063/WhatsApp%20Image%202026-06-16%20at%2009.54.51.jpeg';
const targetPath = path.resolve('public', 'icon.jpg');

async function downloadIcon() {
  console.log(`Downloading icon from ${url}...`);
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(targetPath, buffer);
    console.log(`Successfully saved icon to ${targetPath}`);
  } catch (error) {
    console.error('Failed to download icon:', error);
    process.exit(1);
  }
}

downloadIcon();
