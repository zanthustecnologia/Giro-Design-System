/**
 * O fundo sob o header. O navegador não deixa ler os pixels da página, então o fundo é deduzido:
 * em pontos ao longo da linha do meio do header, o primeiro elemento com fundo opaco ou imagem
 * que está por baixo dele. Imagens do próprio site têm a luz média medida uma vez (num canvas
 * pequeno); cores vêm do CSS calculado.
 *
 * - `data-ground`: o tema do fundo, quando é o oposto do tema da página (o CSS vem de
 *   chrome/header-ground.ts). Cada ponto vota claro ou escuro; o header troca com 60% dos pontos
 *   no tema oposto e volta com 40%, para não piscar no meio-termo nem trocar por um cartão
 *   estreito no meio.
 * - `data-busy`: um terço ou mais dos pontos estão sobre imagem; o véu do vidro fica mais denso
 *   (header.css).
 */

/** Luminância relativa (WCAG) de um sRGB em 0–1. */
const luminance = (r: number, g: number, b: number) => {
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

/** A cor de fundo calculada: `rgb()`/`rgba()` em 0–255 ou `color(srgb …)` em 0–1. */
function parseColor(value: string): { l: number; a: number } | undefined {
  const numbers = value.match(/[\d.]+/g)?.map(Number);
  if (!numbers || numbers.length < 3) return undefined;
  const srgb = value.startsWith('color(');
  const [r, g, b] = (srgb ? numbers : numbers.map((n, i) => (i < 3 ? n / 255 : n))).slice(0, 3);
  const a = numbers.length > 3 ? numbers[3] : 1;
  return { l: luminance(r, g, b), a };
}

const imageLight = new WeakMap<HTMLImageElement, number | null>();

/** A luz média de uma imagem, medida uma vez. `null`: ainda carregando ou de outro site. */
function measureImage(image: HTMLImageElement): number | null {
  if (imageLight.has(image)) return imageLight.get(image)!;
  if (!image.complete || !image.naturalWidth) return null;
  let light: number | null = null;
  try {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 16;
    const context = canvas.getContext('2d', { willReadFrequently: true })!;
    context.drawImage(image, 0, 0, 16, 16);
    const data = context.getImageData(0, 0, 16, 16).data;
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) sum += luminance(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
    light = sum / (data.length / 4);
  } catch {
    // Imagem de outro site: o canvas fica bloqueado e a luz é desconhecida.
  }
  imageLight.set(image, light);
  return light;
}

/** O que está sob um ponto: a luz (se dá para saber) e se é imagem. */
function under(header: HTMLElement, x: number, y: number): { light?: number; image: boolean } {
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue;
    if (element instanceof HTMLImageElement) return { light: measureImage(element) ?? undefined, image: true };
    if (element instanceof HTMLVideoElement || element instanceof HTMLCanvasElement) return { image: true };
    const style = getComputedStyle(element);
    const color = parseColor(style.backgroundColor);
    if (color && color.a >= 0.5) return { light: color.l, image: style.backgroundImage.includes('url(') };
    if (style.backgroundImage.includes('url(')) return { image: true };
  }
  const page = parseColor(getComputedStyle(document.body).backgroundColor);
  return { light: page && page.a >= 0.5 ? page.l : undefined, image: false };
}

/** Acima desta luminância, o ponto é claro: texto escuro lê melhor que branco. */
const LIGHT_POINT = 0.18;
/** A parte dos pontos no tema oposto para trocar, e abaixo da qual volta. */
const SWITCH = 0.6;
const RETURN = 0.4;
const POINTS = 12;

export function watchHeaderGround(header: HTMLElement) {
  let frame = 0;

  const update = () => {
    frame = 0;
    const rect = header.getBoundingClientRect();
    const y = rect.top + rect.height / 2;
    const lights: number[] = [];
    let images = 0;
    for (let i = 0; i < POINTS; i += 1) {
      const x = rect.left + 16 + ((rect.width - 32) * i) / (POINTS - 1);
      const { light, image } = under(header, x, y);
      if (light !== undefined) lights.push(light);
      if (image) images += 1;
    }

    const pageDark = document.documentElement.dataset.theme === 'dark';
    const current = header.dataset.ground ?? (pageDark ? 'dark' : 'light');
    if (lights.length) {
      const base = pageDark ? 'dark' : 'light';
      const opposite = pageDark ? 'light' : 'dark';
      const share = lights.filter((light) => (light > LIGHT_POINT ? 'light' : 'dark') === opposite).length / lights.length;
      const ground = current === opposite ? (share > RETURN ? opposite : base) : share >= SWITCH ? opposite : base;
      if (ground === base) delete header.dataset.ground;
      else header.dataset.ground = ground;
    }
    header.toggleAttribute('data-busy', images / POINTS >= 1 / 3);
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  // Uma imagem que acabou de carregar pode estar sob o header.
  document.addEventListener('load', schedule, true);
  // Trocou o tema da página: o que é "oposto" mudou.
  new MutationObserver(() => {
    delete header.dataset.ground;
    schedule();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  schedule();
}
