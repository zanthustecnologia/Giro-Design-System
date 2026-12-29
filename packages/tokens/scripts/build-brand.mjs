// Gera build/brand/contract.json: o contrato da marca (src/brand/contract.json) com os valores
// resolvidos, para quem não lê os tokens por referência (o Playground de temas do Hub).
// Cada passo leva a cor do Giro; cada papel semântico citado num par de contraste vira a cor
// dele no claro e no escuro.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { colorName, contract, contractTokens, core, cssName, dark, fail, refOf, resolve, root, semantic } from './source.mjs';

const hex = (token, theme) => String(resolve(token, theme).value).toUpperCase();

function role(ref) {
  const token = semantic.get(ref);
  if (token?.type !== 'color') fail(`o contrato da marca cita {${ref}}, que não é um papel de cor`);
  return { light: hex(token, semantic), dark: hex(dark.get(ref), dark) };
}

const side = (value) => (refOf(value) ? role(refOf(value)) : value);
const fontToken = core.get(contract.font.token) ?? fail(`o contrato da marca cita ${contract.font.token}, que não existe no core`);

const resolved = {
  $description: 'Gerado por packages/tokens/scripts/build-brand.mjs a partir de src/brand/contract.json. Não edite.',
  version: contract.version,
  minContrast: contract.minContrast,
  font: {
    cssVar: cssName(fontToken),
    family: String(fontToken.value).split(',')[0].trim().replace(/["']/g, ''),
    weights: contract.font.weights,
  },
  background: role('color.background.default'),
  scales: contract.scales.map((scale) => ({
    id: scale.id,
    title: scale.title,
    kind: scale.kind,
    steps: contractTokens
      .filter((t) => t.scale === scale)
      .map(({ step, role: description, token, mix }) => ({
        step,
        role: description,
        cssVar: cssName(token),
        dart: colorName(token),
        giro: hex(token, core),
        ...(mix ? { mix } : {}),
      })),
    checks: scale.checks.map((check) => ({ ...check, fg: side(check.fg), bg: side(check.bg) })),
  })),
};

const out = join(root, 'build/brand');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'contract.json'), `${JSON.stringify(resolved, null, 2)}\n`);
console.log(`Contrato da marca: versão ${contract.version}, ${contractTokens.length} tokens.`);
