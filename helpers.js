export const CATEGORY_LABELS = {
  sayur: 'Sayuran',
  buah: 'Buah',
  herbal: 'Herbal & bumbu',
  hias: 'Tanaman hias',
};

export const MODE_LABELS = { tukar: 'Ditukar', hibah: 'Dihibahkan' };

export const todayISO = () => new Date().toISOString().slice(0, 10);

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

// Mengubah FormData menjadi objek bersih (trim + angka).
export const readFormData = (form) => {
  const { name, category, quantity, email, harvestDate, mode, notes } = Object.fromEntries(new FormData(form));
  return {
    name: (name ?? '').trim(),
    category: category ?? '',
    quantity: quantity === '' || quantity == null ? NaN : Number(quantity),
    email: (email ?? '').trim(),
    harvestDate: harvestDate ?? '',
    mode: mode ?? '',
    notes: (notes ?? '').trim(),
  };
};

// Mengembalikan objek { namaField: pesanError }. Kosong = valid.
export const validateSeed = ({ name, category, quantity, email, harvestDate, mode, notes }) => {
  const errors = {};
  if (name.length < 3 || name.length > 40) errors.name = 'Nama benih harus 3–40 karakter.';
  if (!CATEGORY_LABELS[category]) errors.category = 'Pilih salah satu kategori.';
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) errors.quantity = 'Isi bilangan bulat 1–999.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Format email belum benar, contoh: nama@contoh.com.';
  if (!harvestDate) errors.harvestDate = 'Tanggal panen wajib diisi.';
  else if (harvestDate > todayISO()) errors.harvestDate = 'Tanggal panen tidak boleh di masa depan.';
  if (!MODE_LABELS[mode]) errors.mode = 'Pilih ditukar atau dihibahkan.';
  if (notes.length > 120) errors.notes = 'Catatan maksimal 120 karakter.';
  return errors;
};
