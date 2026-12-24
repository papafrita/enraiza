# Enraíza

Sitio web de Enraíza: calzado respetuoso hecho a mano y a medida, y talleres de confección de calzado en Valdivia.

Construido con [Astro](https://astro.build) (sitio estático). El diseño de referencia está en `design_handoff_enraiza_web/`.

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/
npm run check    # chequeo de tipos
```

## Deploy

Cada push a `main` publica el sitio en Cloudflare (Workers, archivos estáticos): https://enraiza.cl

Cloudflare ejecuta `npm run build` y luego `npx wrangler deploy`, que sube `dist/` según `wrangler.jsonc`.
El dominio, el DNS, la redirección de `www` y el correo (`contacto@enraiza.cl`, Email Routing) se administran en el
panel de Cloudflare. El dominio está inscrito en NIC Chile.

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| WhatsApp, Instagram, email, dominio, mostrar/ocultar testimonios | `src/site.config.ts` |
| Modelos (agregar uno = agregar un JSON + su foto) | `src/content/modelos/*.json`, fotos en `src/assets/modelos/` |
| Tabla de tallas, tipos de suela, confección (ergonómico/barefoot) y filtros de la tienda | `src/lib/modelos.ts` |
| Formulario de pedido / consulta de la tienda | `src/components/OrderForm.astro`, mensaje en `src/lib/picker.ts` |
| Textos de “unisex” | `unisexNote` y `modeloFeatures` en `src/lib/modelos.ts` |
| Colores, tipografía, botones, acordeón | `src/styles/global.css` |
| Páginas | `src/pages/` |

Las imágenes se optimizan automáticamente (AVIF/WebP, tamaños responsivos) al hacer build.
Los favicons se generan desde el logo con `node scripts/favicons.mjs`.

## Pendientes con el cliente

- [x] Número de WhatsApp actualizado.
- [x] Dominio definitivo: `https://enraiza.cl` (`site.url`).
- [ ] Testimonios reales (los actuales son de ejemplo).
- [ ] Fechas, duración y valor de los talleres.
- [x] Email: `contacto@enraiza.cl` (se reenvía al Gmail de Enraíza con Cloudflare Email Routing).
- [ ] Confirmar horarios y nombres de los fundadores (página Contacto).
- [ ] Confirmar tabla de tallas.
- [ ] Confirmar textos de confección ergonómica / barefoot (`builds` en `src/lib/modelos.ts`).
- [ ] Logo en SVG/PNG transparente (hoy es un PNG con fondo crema `#FFF7E4`; por eso el header usa ese mismo color sólido).
- [ ] Fotos en alta resolución, sobre todo `medir-pie.png` y `taller-visita.png`.
