/**
 * Confere o contraste dos pares de contrast-pairs.json nos temas claro e escuro, com os valores
 * do build (build/css). Falha o build se algum par ficar abaixo de 4,5:1 (WCAG AA, texto normal).
 *
 *   node scripts/check-contrast.mjs
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MINIMUM = 4.5;

/** As variáveis de um CSS gerado: `--nome: valor;`. */
const vars = (file) =>
  Object.fromEntries([...readFileSync(join(root, 'build/css', file), 'utf8').matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));

const light = { ...vars('core.css'), ...vars('semantic.css') };
const themes = { claro: light, escuro: { ...light, ...vars('themes/dark.css') } };

/** `color.text.onBrand` → `color-text-on-brand`. */
const cssName = (path) => path.replace(/\./g, '-').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** Segue as referências `var(--x)` até a cor. */
function resolve(theme, path) {
  let value = theme[cssName(path)];
  for (let step = 0; value?.startsWith('var(') && step < 20; step++) value = theme[value.slice(6, -1).split(',')[0].trim()];
  if (!/^#[0-9a-f]{6}$/i.test(value ?? '')) throw new Error(`${path}: a cor não é um hex de 6 dígitos (${value ?? 'não existe'}).`);
  return value;
}

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

const { pairs } = JSON.parse(readFileSync(join(root, 'contrast-pairs.json'), 'utf8'));
const failures = [];
for (const [text, surface] of pairs) {
  for (const [name, theme] of Object.entries(themes)) {
    const value = ratio(resolve(theme, text), resolve(theme, surface));
    if (value < MINIMUM) failures.push(`${text} sobre ${surface}, tema ${name}: ${value.toFixed(2)}:1`);
  }
}

if (failures.length) {
  console.error(`Contraste abaixo de ${MINIMUM}:1 (contrast-pairs.json):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log(`contraste: ${pairs.length} pares acima de ${MINIMUM}:1 nos temas claro e escuro`);
