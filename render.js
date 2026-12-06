// Tampilan: hanya manipulasi DOM. Input pengguna selalu lewat textContent (anti XSS).
import { CATEGORY_LABELS, MODE_LABELS, formatDate } from '../utils/helpers.js';

const $ = (selector) => document.querySelector(selector);
const FIELDS = ['name', 'category', 'quantity', 'email', 'harvestDate', 'mode', 'notes'];

const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const buildItem = (seed, { onEdit, onDelete }) => {
  const { id, name, category, quantity, email, harvestDate, mode, notes } = seed;
  const li = el('li', 'seed');
  li.dataset.category = category;

  const count = el('div', 'seed-count');
  count.append(el('strong', '', String(quantity)), el('span', '', 'bungkus'));

  const body = el('div', 'seed-body');
  body.append(
    el('h3', '', name),
    el('p', 'seed-meta', `${CATEGORY_LABELS[category]} · ${MODE_LABELS[mode]}`),
    el('p', 'seed-meta', `Dipanen ${formatDate(harvestDate)} · ${email}`),
  );
  if (notes) body.append(el('p', 'seed-notes', notes));

  const actions = el('div', 'seed-actions');
  const editBtn = el('button', 'btn small', 'Edit');
  editBtn.type = 'button';
  editBtn.setAttribute('aria-label', `Edit ${name}`);
  editBtn.addEventListener('click', () => onEdit(id));
  const delBtn = el('button', 'btn small danger', 'Hapus');
  delBtn.type = 'button';
  delBtn.setAttribute('aria-label', `Hapus ${name}`);
  delBtn.addEventListener('click', () => onDelete(id));
  actions.append(editBtn, delBtn);

  li.append(count, body, actions);
  return li;
};

export const renderList = (seeds, handlers) => {
  const list = $('#seed-list');
  list.replaceChildren();
  if (seeds.length === 0) {
    list.append(el('li', 'empty', 'Belum ada benih yang cocok. Catat benih pertamamu lewat formulir.'));
    return;
  }
  seeds.forEach((seed) => list.append(buildItem(seed, handlers)));
};

export const renderSummary = ({ totalTypes, totalPackets, byCategory }) => {
  const parts = Object.entries(byCategory).map(([cat, n]) => `${CATEGORY_LABELS[cat]} ${n}`);
  const detail = parts.length ? ` (${parts.join(', ')})` : '';
  $('#summary').textContent = `${totalTypes} jenis benih, ${totalPackets} bungkus${detail}`;
};

export const renderErrors = (errors = {}) => {
  FIELDS.forEach((field) => {
    const message = errors[field] ?? '';
    $(`#err-${field}`).textContent = message;
    const input = document.getElementById(field);
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  });
};

export const setStatus = (message, type = 'info') => {
  const node = $('#status');
  node.textContent = message;
  node.dataset.type = type;
};

export const setLoading = (isLoading) => {
  $('#loading').hidden = !isLoading;
};

export const setBusy = (isBusy, label) => {
  const btn = $('#submit-btn');
  btn.disabled = isBusy;
  if (label) btn.textContent = label;
};

export const fillForm = (seed) => {
  const form = $('#seed-form');
  const { name, category, quantity, email, harvestDate, mode, notes } = seed;
  Object.entries({ name, category, quantity, email, harvestDate, notes }).forEach(([key, value]) => {
    form.elements[key].value = value;
  });
  form.querySelectorAll('input[name="mode"]').forEach((radio) => { radio.checked = radio.value === mode; });
  $('#cancel-edit-btn').hidden = false;
  $('#form-title').textContent = 'Edit benih';
  $('#submit-btn').textContent = 'Simpan perubahan';
  form.elements.name.focus();
};

export const resetForm = () => {
  $('#seed-form').reset();
  $('#cancel-edit-btn').hidden = true;
  $('#form-title').textContent = 'Catat benih';
  $('#submit-btn').textContent = 'Simpan benih';
  renderErrors({});
};
