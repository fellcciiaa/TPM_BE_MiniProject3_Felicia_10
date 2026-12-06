// State manager: hanya mengurus data (tanpa menyentuh DOM).
let seeds = [];
let nextId = 1;

export const INITIAL_SEEDS = [
  { id: 1, name: 'Cabai rawit', category: 'sayur', quantity: 12, email: 'sari@contoh.com', harvestDate: '2026-09-14', mode: 'tukar', notes: 'Simpan di toples kedap udara.' },
  { id: 2, name: 'Kemangi', category: 'herbal', quantity: 30, email: 'budi@contoh.com', harvestDate: '2026-10-02', mode: 'hibah', notes: '' },
  { id: 3, name: 'Bunga telang', category: 'hias', quantity: 8, email: 'lina@contoh.com', harvestDate: '2026-08-21', mode: 'tukar', notes: 'Rambat, butuh ajir.' },
  { id: 4, name: 'Tomat ceri', category: 'buah', quantity: 5, email: 'andi@contoh.com', harvestDate: '2026-10-25', mode: 'hibah', notes: 'Dari tanaman ke-3 musim lalu.' },
];

export const getSeeds = () => seeds.map((s) => ({ ...s }));

export const setSeeds = (list) => {
  seeds = list.map((s) => ({ ...s }));
  nextId = seeds.reduce((max, s) => Math.max(max, s.id), 0) + 1;
};

export const findSeed = (id) => seeds.find((s) => s.id === id);

export const addSeed = (data) => {
  const seed = { ...data, id: nextId++ };
  seeds.push(seed);
  return { ...seed };
};

export const updateSeed = (id, changes) => {
  const index = seeds.findIndex((s) => s.id === id);
  if (index === -1) throw new Error(`Benih dengan id ${id} tidak ditemukan.`);
  seeds[index] = { ...seeds[index], ...changes, id };
  return { ...seeds[index] };
};

export const removeSeed = (id) => {
  const before = seeds.length;
  seeds = seeds.filter((s) => s.id !== id);
  return seeds.length < before;
};

export const filterSeeds = ({ keyword = '', category = 'semua' } = {}) => {
  const key = keyword.trim().toLowerCase();
  return getSeeds().filter(({ name, category: cat }) =>
    name.toLowerCase().includes(key) && (category === 'semua' || cat === category)
  );
};

export const summarize = (list) => {
  const byCategory = {};
  list.forEach(({ category, quantity }) => {
    byCategory[category] = (byCategory[category] ?? 0) + quantity;
  });
  return {
    totalTypes: list.length,
    totalPackets: list.reduce((sum, { quantity }) => sum + quantity, 0),
    byCategory,
  };
};
