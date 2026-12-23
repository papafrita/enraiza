import { getCollection, type CollectionEntry } from 'astro:content';
import { url } from './url';

export type Modelo = CollectionEntry<'modelos'>;

// Filtros de la tienda, en el orden en que se muestran.
export const categories = {
  zapato: 'Zapatos',
  botin: 'Botines',
  alpargata: 'Alpargatas',
} as const;

// Todo modelo se puede confeccionar de cualquiera de las dos formas.
export const builds = [
  {
    label: 'Ergonómico',
    hint: 'Con refuerzos en puntera y talón',
    text: 'Lleva refuerzos en la puntera y el talón que le dan estructura y protección, y ayudan a que el zapato mantenga su forma con el uso.',
  },
  {
    label: 'Barefoot',
    hint: 'Sin refuerzos, flexible por completo',
    text: 'Sin refuerzos: el cuero queda blando y flexible de punta a talón, para que el pie se mueva libre y sienta el terreno.',
  },
];

export async function getModelos(): Promise<Modelo[]> {
  const all = await getCollection('modelos');
  return all.sort((a, b) => a.data.order - b.data.order);
}

export const modeloHref = (m: Modelo) => url(`/tienda/${m.id}/`);

// Tabla de tallas. PENDIENTE: confirmar tabla real con el cliente.
export const sizes: { cm: string; talla: number }[] = [
  [22.5, 34], [23.5, 35], [24, 36], [25, 37], [25.5, 38], [26, 39],
  [26.5, 40], [27.5, 41], [28, 42], [28.5, 43], [29.5, 44], [30, 45],
].map(([cm, talla]) => ({ cm: String(cm).replace('.', ','), talla }));

// Todos los modelos son unisex: una sola tabla de tallas para todas las personas.
export const sizeRange = `${sizes[0].talla} a la ${sizes[sizes.length - 1].talla}`;
export const unisexNote = `Todos nuestros modelos son unisex, de la talla ${sizeRange}.`;
export const modeloFeatures = (m: Modelo) => ['Unisex', ...m.data.features];

export const soles = [
  { label: 'Suela delgada', hint: 'Máxima sensibilidad del terreno' },
  { label: 'Suela urbana', hint: 'Más amortiguación para la ciudad' },
];
