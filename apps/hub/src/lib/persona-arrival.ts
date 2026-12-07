/**
 * RASCUNHO (branch sketch/persona-viva, não vai para merge): o que ela comenta ao chegar em
 * cada página. Uma fonte só: as frases estão em lib/persona-voice.ts (VOICE.arrive) e os dados
 * da página vêm do índice de IA (AI_PAGES); uma página nova já ganha comentário pelo grupo.
 */
import { AI_PAGES, VERSIONS } from './ai';
import { VOICE } from './persona-voice';

export function personaArrival(pathname: string): string | undefined {
  const path = pathname.replace(/\/$/, '') || '/';
  const fixed = VOICE.arrive.fixed[path];
  if (fixed !== undefined) return fixed || undefined;
  if (path === '/changelog') return VOICE.arrive.changelog(VERSIONS.react);
  const page = AI_PAGES.find((entry) => entry.path === path);
  return page ? VOICE.arrive.group(page.group, page.title) : undefined;
}
