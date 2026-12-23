import { waLink } from '../site.config';

// Selector de confección / talla / suela de la ficha y del modal de modelos. Arma el mensaje de reserva por WhatsApp.
interface Choice {
  build?: string;
  size?: string;
  sole: string;
}

export function reservation(model: string, { build, size, sole }: Choice) {
  const b = build?.toLowerCase();
  const s = sole.toLowerCase();
  return {
    summary: [model, b ? `confección ${b}` : 'confección por definir', size ? `talla ${size}` : 'talla por definir', s].join(' · '),
    href: waLink(`Hola Enraíza, quiero reservar el modelo ${model}${b ? `, confección ${b}` : ''}${size ? `, talla ${size}` : ''}, con ${s}.`),
  };
}

// Mensaje del formulario de la tienda. '?' significa que la persona aún no lo sabe: se pide ayuda para elegirlo.
export function orderLink(model: string, build: string, size: string): string {
  const known = [
    model === '?' ? 'quiero encargar un par' : `me interesa el modelo ${model}`,
    build !== '?' && `tipo ${build.toLowerCase()}`,
    size !== '?' && `talla ${size}`,
  ].filter(Boolean);
  const unsure = [model === '?' && 'el modelo', build === '?' && 'la confección', size === '?' && 'la talla'].filter((x) => x !== false);
  const help = unsure.length ? ` ¿Me ayudan a elegir ${new Intl.ListFormat('es').format(unsure)}?` : '';
  return waLink(`Hola Enraíza, ${known.join(', ')}.${help}`);
}

// Botones con data-option="build|size|sole" y data-value; el que tenga aria-pressed="true" es el valor inicial.
export function initPicker(root: HTMLElement) {
  const model = root.dataset.model!;
  const summary = root.querySelector<HTMLElement>('[data-summary]')!;
  const reserve = root.querySelector<HTMLAnchorElement>('[data-reserve]')!;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-option]')];

  const choice: Record<string, string | undefined> = {};
  for (const b of buttons) if (b.getAttribute('aria-pressed') === 'true') choice[b.dataset.option!] = b.dataset.value;

  const render = () => {
    for (const b of buttons) b.setAttribute('aria-pressed', String(choice[b.dataset.option!] === b.dataset.value));
    const r = reservation(model, { build: choice.build, size: choice.size, sole: choice.sole! });
    summary.textContent = r.summary;
    reserve.href = r.href;
  };

  for (const b of buttons) {
    b.addEventListener('click', () => {
      choice[b.dataset.option!] = b.dataset.value;
      render();
    });
  }
}
