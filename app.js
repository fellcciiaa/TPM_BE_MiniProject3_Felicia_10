// Controller: menghubungkan event, state, async, dan render.
import {
  INITIAL_SEEDS, getSeeds, setSeeds, findSeed, addSeed, updateSeed, removeSeed, filterSeeds, summarize,
} from './data/state.js';
import { readFormData, validateSeed, todayISO } from './utils/helpers.js';
import { simulateRequest } from './utils/asyncSim.js';
import {
  renderList, renderSummary, renderErrors, setStatus, setLoading, setBusy, fillForm, resetForm,
} from './ui/render.js';

const form = document.querySelector('#seed-form');
const searchInput = document.querySelector('#search');
const categoryFilter = document.querySelector('#filter-category');
const failToggle = document.querySelector('#simulate-fail');

let editingId = null;

const failRate = () => (failToggle.checked ? 1 : 0);

const refresh = () => {
  const visible = filterSeeds({ keyword: searchInput.value, category: categoryFilter.value });
  renderList(visible, { onEdit: startEdit, onDelete: handleDelete });
  renderSummary(summarize(visible));
};

const exitEditMode = () => {
  editingId = null;
  resetForm();
};

function startEdit(id) {
  const seed = findSeed(id);
  if (!seed) return;
  editingId = id;
  fillForm(seed);
  setStatus('Mengedit benih. Ubah data lalu simpan.', 'info');
}

async function handleDelete(id) {
  const seed = findSeed(id);
  if (!seed || !window.confirm(`Hapus "${seed.name}" dari koleksi?`)) return;
  setStatus('Menghapus benih…', 'info');
  try {
    await simulateRequest(() => removeSeed(id), { ms: 600, failRate: failRate() });
    if (editingId === id) exitEditMode();
    refresh();
    setStatus(`"${seed.name}" dihapus.`, 'success');
  } catch (error) {
    setStatus(error.message, 'error');
  }
}

async function handleSubmit(event) {
  event.preventDefault();
  const data = readFormData(form);
  const errors = validateSeed(data);
  renderErrors(errors);
  if (Object.keys(errors).length > 0) {
    setStatus('Periksa kembali isian yang bertanda error.', 'error');
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }

  const isEdit = editingId !== null;
  setBusy(true, 'Menyimpan…');
  setStatus('Menyimpan ke server simulasi…', 'info');
  try {
    const saved = await simulateRequest(
      () => (isEdit ? updateSeed(editingId, data) : addSeed(data)),
      { ms: 900, failRate: failRate() },
    );
    exitEditMode();
    refresh();
    setStatus(`"${saved.name}" ${isEdit ? 'diperbarui' : 'disimpan'}.`, 'success');
  } catch (error) {
    setStatus(error.message, 'error');
    setBusy(false, isEdit ? 'Simpan perubahan' : 'Simpan benih');
    return;
  }
  setBusy(false);
}

const init = async () => {
  form.elements.harvestDate.max = todayISO();
  setLoading(true);
  try {
    const initial = await simulateRequest(() => INITIAL_SEEDS, { ms: 1200 });
    setSeeds(initial);
  } catch (error) {
    setStatus(error.message, 'error');
  } finally {
    setLoading(false);
    refresh();
  }
};

form.addEventListener('submit', handleSubmit);
document.querySelector('#cancel-edit-btn').addEventListener('click', () => {
  exitEditMode();
  setStatus('Edit dibatalkan.', 'info');
});
searchInput.addEventListener('input', refresh);
categoryFilter.addEventListener('change', refresh);

init();
