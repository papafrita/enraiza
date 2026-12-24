// Datos de contacto y marca. Editar aquí para cambiarlos en todo el sitio.
export const site = {
  name: 'Enraíza',
  // Dominio público (se usa en canonical, Open Graph y sitemap).
  url: 'https://enraiza.cl',
  whatsapp: '56939362967',
  address: 'Yungay 735, Valdivia',
  instagram: 'enraizazapatos',
  facebook: 'https://www.facebook.com/Enraizacalzado',
  // Se reenvía a enraizacontacto@gmail.com con Cloudflare Email Routing.
  email: 'contacto@enraiza.cl',
  // Los testimonios actuales son de ejemplo: dejar en false hasta tener reales.
  showTestimonials: false,
};

export const igHandle = '@' + site.instagram;
export const igLink = `https://instagram.com/${site.instagram}`;
export const fbLink = site.facebook;
export const mailLink = `mailto:${site.email}`;

export function waLink(text: string): string {
  return `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}

export const waGeneral = waLink('Hola Enraíza, quisiera hacer una consulta.');
export const waTaller = waLink('Hola Enraíza, quiero información sobre el próximo taller.');
