/**
 * O feedback do Hub vai para o Google Forms do Giro (lib/nav.ts, FEEDBACK_URL): a Chu
 * envia as respostas direto ao formulário, sem login, e elas chegam na planilha dele.
 *
 * Os identificadores abaixo são as perguntas do formulário (o `entry.` de cada uma, na
 * página pública dele). Mudou uma pergunta no Forms, muda aqui.
 */
import { readPlatform } from './ai-pin';

import { FEEDBACK_URL } from '@/lib/nav';

/** Onde o formulário recebe as respostas: o mesmo endereço, em /formResponse. */
export const FEEDBACK_ACTION = FEEDBACK_URL.replace(/\/viewform.*$/, '/formResponse');

const FIELDS = {
  type: 'entry.21981234',
  context: 'entry.1386002126',
  message: 'entry.2061612525',
  email: 'entry.540481188',
} as const;

/**
 * As opções da pergunta "Tipo da mensagem", com o texto exato do formulário. Opção nova entra
 * primeiro lá: o Forms recusa a resposta inteira quando ela não existe, e daqui não dá para saber.
 */
export const FEEDBACK_TYPES = ['Problema', 'Sugestão', 'Dúvida', 'Outro'] as const;
export type FeedbackType = (typeof FEEDBACK_TYPES)[number];

/** Como cada tipo aparece no Hub. O formulário recebe o texto dele (Problema); a tela diz que bug entra aí. */
export const FEEDBACK_LABELS: Record<FeedbackType, string> = {
  Problema: 'Problema ou bug',
  Sugestão: 'Sugestão',
  Dúvida: 'Dúvida',
  Outro: 'Outro',
};

export const FEEDBACK_MESSAGE_MAX = 2000;

/** Um e-mail que parece um e-mail. O resto, quem responde confere. */
export const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

/** O que vai junto sem a pessoa escrever: a página, o tema, a plataforma e o tamanho da tela. */
export function feedbackContext() {
  // A home tem o nome do Giro no título; na planilha, ela é o Início.
  const home = window.location.pathname === '/';
  const page = home ? 'Início' : document.querySelector('h1')?.textContent?.trim() || document.title;
  const theme = document.documentElement.dataset.theme === 'dark' ? 'escuro' : 'claro';
  const platform = readPlatform();
  const platformName = platform === 'flutter' ? 'Flutter' : platform === 'react' ? 'React' : undefined;
  const address = `${window.location.origin}${window.location.pathname}`;
  return {
    /** Para a pessoa ler, embaixo do formulário: o que a Chu envia além do que ela escreveu, e por quê. */
    summary: `Junto com a mensagem, envio ${
      platformName ? 'o endereço desta página, o tema e a plataforma' : 'o endereço desta página e o tema'
    }, para o time entender o contexto.`,
    /** Para a coluna "Página de contexto" da planilha. */
    text: [
      address,
      page,
      `tema ${theme}`,
      `plataforma ${platformName ?? 'não escolhida'}`,
      `tela ${window.innerWidth}×${window.innerHeight}`,
    ].join(' · '),
  };
}

/**
 * Envia ao formulário. O Google não deixa outra página ler a resposta (no-cors): a promessa
 * resolve quando a rede aceita o envio e falha quando não há rede.
 */
export async function sendFeedback(answer: { type?: FeedbackType; message: string; email?: string; context: string }) {
  const body = new URLSearchParams();
  if (answer.type) body.set(FIELDS.type, answer.type);
  body.set(FIELDS.context, answer.context);
  body.set(FIELDS.message, answer.message);
  if (answer.email) body.set(FIELDS.email, answer.email);
  await fetch(FEEDBACK_ACTION, { method: 'POST', mode: 'no-cors', body });
}
