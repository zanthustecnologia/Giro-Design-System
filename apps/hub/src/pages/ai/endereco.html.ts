import { aiAddressHtml } from '../../lib/ai-address';

/*
 * /ai/endereco.html: o bloco "Para assistentes de IA" (lib/ai-address.ts) sozinho, para a
 * integração docs-sites colocar no HTML do /storybook. Ela apaga o arquivo depois.
 */
export function GET() {
  return new Response(aiAddressHtml('h1'), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
