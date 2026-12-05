import { VERSIONS } from '../../lib/ai';
import { PIN_LIMIT, pinText } from '../../lib/ai-pin';

const PIN_TEXT = pinText(VERSIONS);

/*
 * /ai/fixar.md: o texto fixo (lib/ai-pin.ts), para colar nas instruções da IA ou salvar como
 * AGENTS.md, CLAUDE.md ou .github/copilot-instructions.md. O build para se ele não couber
 * no menor campo de instruções.
 */
export function GET() {
  if (PIN_TEXT.length > PIN_LIMIT) {
    throw new Error(`O texto fixo tem ${PIN_TEXT.length} caracteres; o limite é ${PIN_LIMIT} (lib/ai-pin.ts).`);
  }
  return new Response(`${PIN_TEXT}\n`, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
