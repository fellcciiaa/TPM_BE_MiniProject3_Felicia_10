// Simulasi "server": semua operasi menunggu beberapa saat (non-blocking).
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulateRequest = async (action, { ms = 800, failRate = 0 } = {}) => {
  await delay(ms);
  if (Math.random() < failRate) {
    throw new Error('Koneksi ke server simulasi terputus. Silakan coba lagi.');
  }
  return action();
};
