import { PAINTINGS, EMAIL } from './paintings.js';
const files = import.meta.glob('../assets/*.{webp,jpg,jpeg,png}', { eager: true, import: 'default' });
export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
export const img = p => files[`../assets/${p.image}`];
export const price = p => p.status === 'Sold' ? 'SOLD' : p.price || 'Price on request';
export const mail = s => `mailto:${EMAIL}?subject=${encodeURIComponent(s)}`;
export const cats = ['All', 'Available', ...new Set(PAINTINGS.map(p => p.category))];
export const inCat = c => PAINTINGS.filter(p => c === 'All' || (c === 'Available' ? p.status === 'Available' : p.category === c));
