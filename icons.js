/* Pfötchen – 50 eigene Linien-Symbole (24×24, stroke) */
window.ICONS = {
  /* Alltag & Zuhause */
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  cart: '<path d="M3 4h2.2l2.4 11h10.2l2-8H6.4"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  bag: '<path d="M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
  package: '<path d="M3 7.5l9-4.5 9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5"/><path d="M12 12v9"/><path d="M7.5 5.2l9 4.6"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  wrench: '<path d="M14.5 4.2a5 5 0 0 0-5.3 6.6L3.5 16.5a2 2 0 0 0 0 2.8l1.2 1.2a2 2 0 0 0 2.8 0l5.7-5.7a5 5 0 0 0 6.6-5.3l-3 3-3.1-.6-.6-3.1z"/>',
  leaf: '<path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15z"/><path d="M5 20l8.5-8.5"/>',
  coins: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  /* Unterwegs & Reisen */
  car: '<path d="M3 16v-3l2.2-4.8A2 2 0 0 1 7 7h10a2 2 0 0 1 1.8 1.2L21 13v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h18"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
  fuel: '<rect x="4" y="3" width="10" height="18" rx="1.5"/><path d="M4 10h10"/><path d="M14 8h2l3 3v7a1.5 1.5 0 0 1-3 0v-3.5h-2"/>',
  parking: '<rect x="4" y="3" width="16" height="18" rx="4"/><path d="M10 17V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14"/><circle cx="9" cy="14" r=".9"/><circle cx="15" cy="14" r=".9"/><path d="M8 21l2-4M16 21l-2-4"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="2.5"/><path d="M4 11h16M4 7h16"/><path d="M7 18v3M17 18v3"/><circle cx="8" cy="14.5" r=".9"/><circle cx="16" cy="14.5" r=".9"/>',
  bike: '<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h6l2 7"/><path d="M10 9l3 7"/><path d="M15 6h3"/>',
  plane: '<path d="M21.5 3.5L2.5 11l7 2.5 2.5 7z"/><path d="M9.5 13.5l12-10"/>',
  bed: '<path d="M3 19V6"/><path d="M3 15h18v4"/><path d="M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="2"/>',
  suitcase: '<rect x="4" y="7" width="16" height="13" rx="2.5"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M9 11v5M15 11v5"/>',
  /* Essen & Trinken */
  coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3.5v2.5M12 3.5v2.5"/>',
  restaurant: '<path d="M7 3v18"/><path d="M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3"/><path d="M17 21V3c-2.2 1.6-3 4.5-3 8h3"/>',
  pizza: '<path d="M12 21L3 6.5c5.6-3.3 12.4-3.3 18 0z"/><path d="M5 9.7c4.4-2.3 9.6-2.3 14 0"/><circle cx="10" cy="12" r="1"/><circle cx="14" cy="13.5" r="1"/><circle cx="12" cy="16.5" r=".8"/>',
  burger: '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 14h18"/><path d="M5 17h14v1a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/>',
  cocktail: '<path d="M4 4h16l-8 9z"/><path d="M12 13v7"/><path d="M8 20h8"/><path d="M15 4l3-2"/>',
  beer: '<path d="M6 8h10v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M16 10.5h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2"/><path d="M6 8a3 3 0 0 1 5-2.2A3 3 0 0 1 16 8"/><path d="M9.5 12v5M12.5 12v5"/>',
  bread: '<path d="M4 11a4 4 0 0 1 4-5h8a4 4 0 0 1 4 5v8H4z"/><path d="M9 10v3M15 10v3M12 9v3"/>',
  icecream: '<path d="M8 11l4 10 4-10"/><path d="M7 11a5 5 0 0 1 10 0z"/><path d="M10 6.5a2 2 0 0 1 4 0"/>',
  /* Beauty & Mode */
  lotion: '<path d="M9.5 3h5v3h-5z"/><path d="M8 6h8l1 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9z"/><path d="M10 13h4"/>',
  lipstick: '<path d="M8 21h8"/><path d="M9 21v-9h6v9"/><path d="M10 12V7.5L14 4v8"/>',
  shirt: '<path d="M8 3L3 6l2 4.5 2-1V21h10V9.5l2 1L21 6l-5-3a4 4 0 0 1-8 0z"/>',
  dress: '<path d="M9.5 3h5l-1 5 4.5 13H6l4.5-13z"/><path d="M10.5 8h3"/>',
  shoe: '<path d="M3 18h18"/><path d="M3 18v-7.5l5 1 3-4c2 2 5 3 8 3.5a2.5 2.5 0 0 1 2 2.5V18"/><path d="M11 11l1.5 1M13.5 9.5l1.5 1"/>',
  scissors: '<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5L20 19M8.5 15.5L20 5"/>',
  /* Freizeit & Technik */
  dumbbell: '<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>',
  palette: '<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-.9 2-1.9 0-1-.6-1.5-.6-2.4 0-1 .8-1.7 1.8-1.7H18a3 3 0 0 0 3-3C21 6.8 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.1"/><circle cx="9.5" cy="7" r="1.1"/><circle cx="14.5" cy="7" r="1.1"/>',
  brush: '<path d="M18 3l3 3-9 9-3-3z"/><path d="M9 12c-3 0-5 2-5 5 0 1.6-1 2.6-2 3 4.5 1 9.5-.5 10-5"/>',
  book: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  ticket: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z"/><path d="M14 7v2M14 11v2M14 15v2"/>',
  gamepad: '<path d="M7 8h10a5 5 0 0 1 5 5v1a3 3 0 0 1-5.4 1.8L15 14H9l-1.6 1.8A3 3 0 0 1 2 14v-1a5 5 0 0 1 5-5z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="16" cy="11" r=".9"/><circle cx="18" cy="13" r=".9"/>',
  flower: '<circle cx="12" cy="8" r="1.8"/><circle cx="12" cy="4.6" r="1.8"/><circle cx="15.4" cy="8" r="1.8"/><circle cx="12" cy="11.4" r="1.8"/><circle cx="8.6" cy="8" r="1.8"/><path d="M12 13.2V21"/><path d="M12 18.5c-2.5 0-4.5-1.3-4.5-3.5 2.5 0 4.5 1.3 4.5 3.5z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9"/><path d="M12 8v13"/><path d="M12 8C10.5 4.5 6.5 4 6.5 6.5S10 8 12 8zM12 8c1.5-3.5 5.5-4 5.5-1.5S14 8 12 8z"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
  sparkle: '<path d="M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>',
  /* Familie, Tiere & Gesundheit */
  cat: '<path d="M5 4l3.5 4h7L19 4v9.5a7 7 0 0 1-14 0z"/><circle cx="9.5" cy="13" r=".9"/><circle cx="14.5" cy="13" r=".9"/><path d="M11 15.5h2l-1 1z"/>',
  paw: '<circle cx="8" cy="6.5" r="1.9"/><circle cx="16" cy="6.5" r="1.9"/><circle cx="4.8" cy="11.5" r="1.9"/><circle cx="19.2" cy="11.5" r="1.9"/><path d="M12 11.5c-3 0-5.2 3.2-5.2 5.6 0 1.9 2 2.5 5.2 1.5 3.2 1 5.2.4 5.2-1.5 0-2.4-2.2-5.6-5.2-5.6z"/>',
  baby: '<path d="M9 2.5h6"/><path d="M10 2.5V5M14 2.5V5"/><path d="M8.5 5h7l.5 3v11a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8z"/><path d="M8.5 12H12M8.5 15.5H12"/>',
  school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/><path d="M22 9v5"/>',
  pharmacy: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
  pill: '<path d="M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7z"/><path d="M7 10l7 7"/>'
};
window.ICON_GROUPS = [
  ['g_daily', ['home', 'cart', 'bag', 'package', 'bulb', 'wrench', 'leaf', 'coins']],
  ['g_move', ['car', 'fuel', 'parking', 'train', 'bus', 'bike', 'plane', 'bed', 'suitcase']],
  ['g_food', ['coffee', 'restaurant', 'pizza', 'burger', 'cocktail', 'beer', 'bread', 'icecream']],
  ['g_style', ['lotion', 'lipstick', 'shirt', 'dress', 'shoe', 'scissors']],
  ['g_fun', ['dumbbell', 'palette', 'brush', 'book', 'music', 'ticket', 'gamepad', 'flower', 'gift', 'heart', 'sparkle', 'phone', 'laptop']],
  ['g_family', ['cat', 'paw', 'baby', 'school', 'pharmacy', 'pill']]
];
