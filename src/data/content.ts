export interface ContentItem {
  id: number;
  title: string;
  gradient: string;
  year: number;
  rating: string;
  duration: string;
  match: number;
  description: string;
}

export interface Category {
  id: number;
  name: string;
  items: ContentItem[];
}

const gradients = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
  'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
  'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
  'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)',
  'linear-gradient(135deg, #c3cfe2 0%, #c3cfe2 100%)',
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
  'linear-gradient(135deg, #cd9cf2 0%, #f6f3ff 100%)',
  'linear-gradient(135deg, #fddb92 0%, #d1fdff 100%)',
  'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
  'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  'linear-gradient(135deg, #ff0844 0%, #ffb199 100%)',
  'linear-gradient(135deg, #00c6fb 0%, #005bea 100%)',
  'linear-gradient(135deg, #b721ff 0%, #21d4fd 100%)',
  'linear-gradient(135deg, #08aeea 0%, #2af598 100%)',
];

const titles = [
  'The Dark Chronicles', 'Midnight Sun', 'Beyond the Stars', 'Silent Echoes',
  'Crimson Tide', 'The Last Frontier', 'Neon Dreams', 'Shadow Protocol',
  'Electric Hearts', 'The Forgotten Path', 'Quantum Break', 'Ember Rising',
  'Steel Thunder', 'Velvet Horizon', 'Arctic Storm', 'Desert Rose',
  'Ocean\'s Edge', 'Mountain Peak', 'Urban Legends', 'Digital Dawn',
  'Cosmic Journey', 'Wild Frontier', 'Lost Kingdom', 'Fire & Ice',
  'The Great Unknown', 'Parallel Worlds', 'Time Spiral', 'Lunar Eclipse',
  'Solar Flare', 'Gravity Falls'
];

const descriptions = [
  'A thrilling adventure that will keep you on the edge of your seat.',
  'An emotional journey through time and space.',
  'When darkness falls, heroes rise to face their destiny.',
  'A heart-pounding mystery that unravels secrets of the past.',
  'Love, loss, and redemption in a world turned upside down.',
  'The ultimate battle between good and evil begins.',
];

function generateItems(startId: number, count: number): ContentItem[] {
  return Array.from({ length: count }, (_, i) => ({
    id: startId + i,
    title: titles[(startId + i) % titles.length],
    gradient: gradients[(startId + i) % gradients.length],
    year: 2020 + Math.floor(Math.random() * 5),
    rating: ['TV-MA', 'TV-14', 'PG-13', 'R', 'TV-PG'][Math.floor(Math.random() * 5)],
    duration: `${1 + Math.floor(Math.random() * 2)}h ${Math.floor(Math.random() * 60)}m`,
    match: 85 + Math.floor(Math.random() * 15),
    description: descriptions[Math.floor(Math.random() * descriptions.length)],
  }));
}

export const categories: Category[] = [
  { id: 1, name: 'Trending Now', items: generateItems(1, 8) },
  { id: 2, name: 'Popular on Netflix', items: generateItems(10, 8) },
  { id: 3, name: 'New Releases', items: generateItems(20, 8) },
  { id: 4, name: 'Action & Adventure', items: generateItems(30, 8) },
  { id: 5, name: 'Sci-Fi & Fantasy', items: generateItems(40, 8) },
  { id: 6, name: 'Documentaries', items: generateItems(50, 8) },
  { id: 7, name: 'Comedies', items: generateItems(60, 8) },
];

export const heroContent: ContentItem = {
  id: 0,
  title: 'Stranger Things',
  gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
  year: 2024,
  rating: 'TV-14',
  duration: '4 Seasons',
  match: 98,
  description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
};
