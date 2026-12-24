// Antepone el base path del sitio ("/" en enraiza.cl).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => base + (path.startsWith('/') ? path : '/' + path);
