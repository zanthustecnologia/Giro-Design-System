import { Button, ToggleButton } from '@giro-ds/react';
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';

import {
  answerLines,
  intentEntries,
  looksLikeCode,
  platformOf,
  readAssistant,
  readContext,
  readTask,
  type AiIndexEntry,
  type Platform,
} from './ai-intent';
import { PIN_STORAGE, pinGuide, pinGuideFor, pinHref, readPinned, readPlatform, rememberPlatform } from './ai-pin';
import { AI_FILES, SITE, aiPrompt, reviewTask, textPages, type AiFocus, type AiMode } from './ai-prompt';
import Persona, { type PersonaSignal } from './persona/Persona';
import { PERSONA_MOTION, typedAct, type PersonaState } from './persona/persona-model';
import { claimSecret, cuesFor, emitSecret, secretReply, secretWord, smallTalk, type SecretId, type SecretDetail } from './persona/persona-secrets';
import { readMs, VOICE } from './persona/persona-voice';
import Typed from './persona/Typed';
import { isNumber, isString, storedList, storedText, storeText } from './storage';


import type { CodeReview } from './ai-review';

/** O que o console está fazendo agora (o resto do vocabulário vem da interação). */
type Work = 'rest' | 'working' | 'ready' | 'error';
/** Reações curtas: somem sozinhas. */
type Mood = 'listening' | 'found' | null;
const MOOD_MS = { listening: 900, found: 1100 };
/** O tempo mínimo em Trabalhando ao copiar, antes do Pronto. */
const WORK_MS = 1200;
/** Sem tecla por este tempo, a pessoa parou de digitar. */
const TYPING_MS = 1000;
/** Quanto ela pensa depois que a pessoa para, antes de encontrar e responder. */
const PONDER_MS = 800;
/** Quanto o ato de uma palavra secreta fica sozinho na tela, antes de ela pensar. */
const SECRET_HOLD_MS = 1800;

/**
 * A apresentação (as falas estão em ai/persona/persona-voice.ts): na primeira vez que o console abre
 * na sessão, ela cumprimenta, diz o que faz e termina no pedido, que fica. Nas outras vezes,
 * vai direto ao pedido.
 */
const INTRO = VOICE.intro;
const INTRO_KEY = 'giro-ai-intro';
/** Ela já cumprimentou nesta sessão. */
const GREET_KEY = 'giro-ai-greet';
/** As dicas que ela já deu nesta sessão (não repete). */
const TIPS_KEY = 'giro-ai-tips';
/** As páginas que ela já comentou nesta sessão (não repete). */
const ARRIVED_KEY = 'giro-ai-arrived';
/** Por quanto tempo o comentário da chegada espera uma pausa da pessoa. */
const ARRIVE_WAIT_MS = 30000;
/** Quantos segundos parada até cada fala sozinha; a última é o aviso de que vai cochilar. */
// Ela fala sozinha aos 25 e aos 75 s; só depois de 3 min parada é que vai descansar.
const IDLE_PLAN = [25, 75, 180];
/** As páginas de componentes visitadas na sessão e se ela já comemorou. */
const COMPONENTS_KEY = 'giro-persona-components';
/** O aviso de Giro fixado desatualizado: uma vez por sessão. */
const STALE_KEY = 'giro-ai-stale';

export interface AiFabProps {
  versions: { react: string; tokens: string; flutter: string };
  /** A página aberta, quando ela tem versão em markdown. */
  page?: { title: string; markdown: string };
  /** O que ela comenta ao chegar nesta página (ai/persona/persona-arrival.ts). */
  arrival?: string;
  /** Os endereços (slugs) das páginas de componentes (um segredo: visitar todas). */
  componentPages?: string[];
}

const MODES: { value: AiMode; label: string; hint: string }[] = [
  { value: 'link', label: 'Link', hint: 'Copio um texto curto com os links do Giro, e a IA lê as páginas. Para ChatGPT, Claude e Gemini.' },
  { value: 'text', label: 'Texto', hint: 'O Giro vai dentro do texto copiado. Para Copilot, Adapta e IAs que não abrem links.' },
];

/** Estimativa: cerca de 4 caracteres por token. */
const tokensOf = (text: string) => {
  const count = text.length / 4;
  return count < 1000
    ? `≈ ${Math.round(count / 10) * 10} tokens`
    : `≈ ${(count / 1000).toFixed(1).replace('.', ',')} mil tokens`;
};

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const ArrowIcon = ({ down = false }: { down?: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {down ? <path d="M12 5v14M6 13l6 6 6-6" /> : <path d="M7 17 17 7M8 7h9v9" />}
  </svg>
);

const PinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 4h6l-1 6 3 3H7l3-3-1-6ZM12 13v7" />
  </svg>
);

/** Tamanho máximo do trecho selecionado que vai junto (caracteres). */
const EXCERPT_MAX = 1200;
/** Do clique ao console aberto: a seleção guardada no clique só vale dentro deste tempo. */
const KEPT_MS = 1500;

/** Duração da saída (a do --motion-duration-collapse), para desmontar depois da animação. */
const CLOSE_MS = 180;

/** Cache dos markdowns baixados (instruções e páginas do foco). */
const cache = new Map<string, Promise<string>>();
const load = (path: string) => {
  const pending = cache.get(path) ?? fetch(path).then((response) => (response.ok ? response.text() : Promise.reject()));
  cache.set(path, pending);
  // O que falhou não fica guardado; a próxima vez tenta de novo.
  pending.catch(() => cache.get(path) === pending && cache.delete(path));
  return pending;
};

/**
 * Giro para IA. A funcionalidade é a personalidade: o núcleo de luz ouve enquanto a pessoa
 * escreve, lê a tarefa e encontra no índice do Giro os componentes e as diretrizes que se
 * aplicam, e leva esse foco no texto copiado (no modo Texto, com as páginas inteiras).
 * O botão do canto se expande no console; não é modal: Esc ou um clique fora fecham.
 */
export default function AiFab({ versions, page, arrival, componentPages }: AiFabProps) {
  const [phase, setPhase] = useState<'closed' | 'open' | 'closing'>('closed');
  const [hover, setHover] = useState(false);
  /*
   * O balão do canto. Passando o mouse, ela oferece ajuda (VOICE.fab); sozinha, diz uma
   * frase (`line`): o cumprimento na primeira vez da sessão e, quando ninguém mexe, o que dá
   * para fazer (ver VOICE.idle).
   */
  const [line, setLine] = useState<string | null>(null);
  const lineTimer = useRef<number | undefined>(undefined);
  const bubbleText = phase === 'closed' ? (hover ? VOICE.fab.hover : line) : null;
  const bubble = !!bubbleText;
  // A última fala fica no balão enquanto ele some; cada fala nova é digitada de novo.
  const [bubbleLine, setBubbleLine] = useState({ text: VOICE.fab.hover, turn: 0 });
  const [bubbleTyping, setBubbleTyping] = useState(false);
  useEffect(() => {
    if (!bubbleText) return;
    setBubbleLine((current) => ({ text: bubbleText, turn: current.turn + 1 }));
    setBubbleTyping(true);
  }, [bubbleText]);
  // O que fazer quando ela terminar a fala sozinha (cochilar, depois de avisar).
  const afterLine = useRef<(() => void) | undefined>(undefined);
  // Terminou de dizer: o balão fica o tempo de ler e some (se não foi o ponteiro que chamou).
  const bubbleSaid = () => {
    setBubbleTyping(false);
    if (hover || !line) return;
    window.clearTimeout(lineTimer.current);
    lineTimer.current = window.setTimeout(() => {
      setLine(null);
      afterLine.current?.();
      afterLine.current = undefined;
    }, readMs(line));
  };
  // Para quem está fora do React (os ouvintes da página), o que está valendo agora.
  const now = useRef({ phase, hover, line });
  now.current = { phase, hover, line };
  // Ela fala sozinha. Na primeira vez da sessão, cumprimenta; depois, parada há
  // um tempo, até três frases por página, e cochila depois de avisar. Mexeu de novo: "Voltei."
  useEffect(() => {
    // ?falar-rapido encurta as esperas (5 vezes), para testar. Só no servidor de desenvolvimento.
    const fast = import.meta.env.DEV && new URLSearchParams(window.location.search).has('falar-rapido') ? 0.2 : 1;
    const plan = IDLE_PLAN.map((seconds) => seconds * 1000 * fast);
    const quiet = { at: Date.now(), said: 0, dozing: false };
    // Sem armazenamento, o que é uma vez por sessão (o cumprimento, a chegada, as dicas) não acontece:
    // sem ele, se repetiria a cada página.
    const shown = storedList('session', TIPS_KEY, isNumber);
    const say = (text: string, then?: () => void) => {
      window.clearTimeout(lineTimer.current);
      afterLine.current = then;
      setLine(text);
    };
    const nextTip = () => {
      const left = VOICE.idle.tips.map((_, index) => index).filter((index) => !shown.includes(index));
      if (!left.length) return undefined;
      const index = left[Math.floor(Math.random() * left.length)];
      shown.push(index);
      return storeText('session', TIPS_KEY, JSON.stringify(shown)) ? VOICE.idle.tips[index] : undefined;
    };
    let greet = 0;
    const greeting = !storedText('session', GREET_KEY) && storeText('session', GREET_KEY, '1');
    if (greeting) greet = window.setTimeout(() => say(VOICE.fab.hello), 1200);
    // Ao chegar: um comentário sobre a página, uma vez por página na sessão, depois de uns
    // segundos (e depois do cumprimento). Se a pessoa estiver rolando ou digitando, espera a
    // primeira pausa, por até 30 s (numa página longa, ela entra rolando). Conta como a primeira
    // das falas da página.
    const path = window.location.pathname.replace(/\/$/, '') || '/';
    const visited = storedList('session', ARRIVED_KEY, isString);
    const arrive = arrival && !visited.includes(path) ? { at: Date.now() + (greeting ? 5500 : 2500) * fast, text: arrival } : undefined;
    let busyAt = 0;
    let typedAt = 0;
    // Mexer conta como presença; rolar adia a próxima fala; teclar e clicar cortam a que está no
    // ar. Rolar não corta: quem lê rola, e a fala sumia antes de ser lida.
    const active = (event: Event) => {
      quiet.at = Date.now();
      if (event.type !== 'pointermove') busyAt = Date.now();
      if (event.type === 'keydown') typedAt = Date.now();
      if (quiet.dozing) {
        quiet.dozing = false;
        signal.current.act = 'wake';
        say(VOICE.idle.back);
        return;
      }
      if ((event.type === 'keydown' || event.type === 'pointerdown') && now.current.line) setLine(null);
    };
    const events = ['pointermove', 'pointerdown', 'keydown', 'scroll'] as const;
    events.forEach((type) => window.addEventListener(type, active, { passive: true }));
    const tick = window.setInterval(() => {
      const { phase: current, hover: over, line: talking } = now.current;
      // Um campo com foco só a cala enquanto a pessoa digita: o filtro escolhido não conta.
      const typing =
        Date.now() - typedAt < 4000 && document.activeElement?.matches('input, textarea, select, [contenteditable="true"]');
      if (current !== 'closed' || over || talking || document.hidden || typing || quiet.dozing) return;
      if (arrive && !quiet.said && Date.now() >= arrive.at) {
        if (Date.now() > arrive.at + ARRIVE_WAIT_MS) quiet.said = 1;
        else if (Date.now() - busyAt > 1200) {
          quiet.said = 1;
          visited.push(path);
          if (storeText('session', ARRIVED_KEY, JSON.stringify(visited))) say(arrive.text);
        }
        return;
      }
      if (quiet.said >= plan.length || Date.now() - quiet.at < plan[quiet.said]) return;
      const last = quiet.said === plan.length - 1;
      const text = last ? VOICE.idle.rest : quiet.said === 0 && page ? VOICE.idle.page(page.title) : nextTip();
      quiet.said += 1;
      if (!text) return;
      say(
        text,
        last
          ? () => {
              quiet.dozing = true;
              signal.current.act = 'doze';
            }
          : undefined,
      );
    }, 1000);
    return () => {
      window.clearTimeout(greet);
      window.clearInterval(tick);
      events.forEach((type) => window.removeEventListener(type, active));
    };
  }, [page, arrival]);

  const [mode, setMode] = useState<AiMode>('link');
  /*
   * O que levar. O Giro inteiro é o padrão; a tarefa é opcional, porque ela ainda
   * não entende tudo o que a pessoa escreve. O texto fica guardado ao voltar para o Giro inteiro.
   */
  const [scope, setScope] = useState<'whole' | 'task'>('whole');
  const [draft, setDraft] = useState('');
  const task = scope === 'task' ? draft : '';
  const [state, setState] = useState<Work>('rest');
  const [mood, setMood] = useState<Mood>(null);
  const [thinking, setThinking] = useState(false);
  // A pessoa digitou no console há menos de TYPING_MS.
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef<number | undefined>(undefined);
  // Depois de digitar, ela pensa (PONDER_MS); o "encontrei" espera o fim.
  const [pondering, setPondering] = useState(false);
  // O ato de uma palavra secreta na tela: ela fica só atenta (sem ouvir, pensar nem falar).
  const [holding, setHolding] = useState(false);
  const ponderTimer = useRef<number | undefined>(undefined);
  const pendingFound = useRef(false);
  const [message, setMessage] = useState('');
  // O controle que a pessoa está olhando (mouse ou foco): ela explica para que serve.
  const [explaining, setExplaining] = useState<string | null>(null);
  const [intro, setIntro] = useState(INTRO.length - 1);
  // Ela está digitando uma fala: a forma muda e pulsa a cada letra.
  const [speaking, setSpeaking] = useState(false);
  const introTimer = useRef<number | undefined>(undefined);
  const [instructions, setInstructions] = useState('');
  const [appendix, setAppendix] = useState<string[]>([]);
  const [entries, setEntries] = useState<AiIndexEntry[]>([]);
  // O índice não veio: "não consegui ler" não é "não achei".
  const [noIndex, setNoIndex] = useState(false);
  const [mac, setMac] = useState(false);
  // A IA da pessoa: a última citada numa tarefa ou escolhida em /ia/fixar (ai/ai-pin.ts).
  const [remembered, setRemembered] = useState<string | null>(null);
  // A plataforma lembrada (ai/ai-pin.ts): no Flutter, ela diz o widget de cada componente.
  const [platform, setPlatform] = useState<Platform | undefined>(undefined);
  // O trecho que a pessoa selecionou na página antes de abrir: vai junto como contexto.
  const [excerpt, setExcerpt] = useState('');
  const selection = useRef({ text: '', at: 0 });
  const signal = useRef<PersonaSignal>({ impulse: 0 });
  const moodTimer = useRef<number | undefined>(undefined);
  const fab = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  // O lugar dela no console. Ao abrir, ela sobe do canto até aqui; ao fechar, desce.
  const core = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const closeTimer = useRef<number | undefined>(undefined);
  // A cópia em andamento. Fechar o console ou copiar de novo troca o número, e a anterior se cala.
  const job = useRef(0);
  const found = useRef(new Set<string>());
  const titleId = useId();
  const open = phase === 'open';

  // Um segredo do console (ai/persona/persona-secrets.ts): ela faz, se não disparou há pouco.
  // Até quando o ato de uma palavra secreta está na tela. Pensar e responder esperam
  // por ele: o anel de quem pensa e fala encobre o ato (no "giro", são o mesmo movimento).
  const secretUntil = useRef(0);
  const secret = (id: SecretId, detail?: SecretDetail) => {
    if (!claimSecret(id)) return;
    signal.current.cues = cuesFor(id, detail);
    secretUntil.current = Date.now() + SECRET_HOLD_MS;
  };
  // Enter seguidos com o campo vazio.
  const enters = useRef({ count: 0, at: 0 });

  const stir = (amount: number) => {
    signal.current.impulse = Math.min(1, signal.current.impulse + amount);
  };
  /** Uma batida (sílaba da fala): sobe até `level` e cai sozinha, sem acumular. */
  const pulse = (level: number) => {
    signal.current.impulse = Math.max(signal.current.impulse, level);
  };

  /** Mouse ou foco num controle: ela conta para que ele serve; ao sair, volta à tarefa. */
  const explains = (key: string) => ({
    onMouseEnter: () => {
      setExplaining(key);
      stir(0.15);
    },
    onMouseLeave: () => setExplaining((currentKey) => (currentKey === key ? null : currentKey)),
    onFocus: () => setExplaining(key),
    onBlur: () => setExplaining((currentKey) => (currentKey === key ? null : currentKey)),
  });

  const react = (next: Exclude<Mood, null>) => {
    setMood(next);
    window.clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood(null), MOOD_MS[next]);
  };

  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);
  // Um segredo. Na última página de componentes que faltava na sessão, ela comemora.
  useEffect(() => {
    const slug = window.location.pathname.match(/^\/fundamentos\/componentes\/([^/]+)/)?.[1];
    // Só contam as páginas que existem (um endereço errado não conta).
    if (!slug || !componentPages?.includes(slug)) return;
    try {
      const read = () => JSON.parse(sessionStorage.getItem(COMPONENTS_KEY) ?? '{"pages":[]}') as { pages: string[]; party?: boolean };
      const seen = read();
      if (!seen.pages.includes(slug)) seen.pages.push(slug);
      sessionStorage.setItem(COMPONENTS_KEY, JSON.stringify(seen));
      if (seen.party || !componentPages.every((page) => seen.pages.includes(page))) return;
      // A festa só fica marcada quando acontece: saiu da página antes, ela comemora na próxima.
      const id = window.setTimeout(() => {
        const now = read();
        if (now.party || !claimSecret('componentes')) return;
        sessionStorage.setItem(COMPONENTS_KEY, JSON.stringify({ ...now, party: true }));
        emitSecret('componentes', {}, true);
      }, 2500);
      return () => window.clearTimeout(id);
    } catch {
      // Sem armazenamento: sem contagem.
    }
  }, [componentPages]);
  // Qualquer botão com data-ai-open abre o console; com data-ai-task, já com a tarefa escrita
  // (os exemplos das páginas de Giro e IA).
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const opener = (event.target as Element | null)?.closest?.<HTMLElement>('[data-ai-open]');
      if (!opener) return;
      event.preventDefault();
      const example = opener.dataset.aiTask;
      if (example !== undefined) {
        setDraft(example);
        setScope('task');
        setIntro(INTRO.length - 1);
      }
      setPhase('open');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  useEffect(() => {
    try {
      setRemembered(localStorage.getItem(PIN_STORAGE.assistant));
    } catch {
      /* sem armazenamento: sem memória */
    }
    setPlatform(readPlatform());
  }, []);
  // O clique que abre o console tira a seleção da página: guarda o trecho antes de cada clique.
  useEffect(() => {
    const keep = (event: PointerEvent) => {
      if (panel.current?.contains(event.target as Node)) return;
      selection.current = { text: window.getSelection()?.toString().trim() ?? '', at: Date.now() };
    };
    document.addEventListener('pointerdown', keep, true);
    return () => document.removeEventListener('pointerdown', keep, true);
  }, []);
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(moodTimer.current);
      window.clearTimeout(introTimer.current);
      window.clearTimeout(typingTimer.current);
      window.clearTimeout(ponderTimer.current);
    },
    [],
  );

  /** O console volta ao começo: sem frase de estado, sem cópia e sem digitação em andamento. */
  const settleDown = useCallback(() => {
    job.current += 1;
    [closeTimer, timer, typingTimer, ponderTimer].forEach((pending) => window.clearTimeout(pending.current));
    pendingFound.current = false;
    setMessage('');
    setExplaining(null);
    setState('rest');
    setTyping(false);
    setPondering(false);
    setHolding(false);
  }, []);
  /**
   * Fecha. O foco volta para o botão dela (Esc e o X), menos quando a pessoa clicou em outro
   * lugar da página: aí ele é de onde ela clicou.
   */
  const close = useCallback(
    (refocus = true) => {
      job.current += 1;
      setPhase((current) => (current === 'open' ? 'closing' : current));
      window.clearTimeout(closeTimer.current);
      closeTimer.current = window.setTimeout(() => {
        setPhase('closed');
        settleDown();
        if (refocus) fab.current?.focus();
      }, CLOSE_MS);
    },
    [settleDown],
  );

  /*
   * Ela sobe do canto até o topo do console e desce de volta ao fechar, no tempo e
   * na curva da animação do próprio console (lidos do CSS, para não haver dois números).
   */
  useLayoutEffect(() => {
    const from = fab.current?.getBoundingClientRect();
    const to = core.current?.getBoundingClientRect();
    if (phase === 'closed' || !from || !to || !panel.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { animationDuration, animationTimingFunction } = getComputedStyle(panel.current);
    const duration = animationDuration.endsWith('ms') ? parseFloat(animationDuration) : parseFloat(animationDuration) * 1000;
    const corner = {
      transform: `translate(${from.left + from.width / 2 - (to.left + to.width / 2)}px, ${
        from.top + from.height / 2 - (to.top + to.height / 2)
      }px) scale(${48 / 56})`,
    };
    const frames = phase === 'open' ? [corner, { transform: 'none' }] : [{ transform: 'none' }, corner];
    const flight = core.current?.animate(frames, { duration, easing: animationTimingFunction, fill: 'both' });
    return () => flight?.cancel();
  }, [phase]);

  // Escolheu levar só uma tarefa: o campo aparece e recebe o foco.
  const chooseScope = (next: 'whole' | 'task') => {
    setScope(next);
    stir(0.4);
    if (next === 'task') window.requestAnimationFrame(() => field.current?.focus());
  };

  // Ao abrir: foco no campo, o índice do Giro para ler a tarefa; Esc e clique fora fecham.
  useEffect(() => {
    if (!open) return;
    // Reaberto enquanto fechava: o fechamento não termina.
    settleDown();
    // Vale a seleção de agora; a guardada, só se o clique que abriu acabou de tirá-la. Uma
    // seleção desfeita antes (clique em outro lugar e atalho depois) não volta.
    const kept = Date.now() - selection.current.at < KEPT_MS ? selection.current.text : '';
    selection.current = { text: '', at: 0 };
    const selected = window.getSelection()?.toString().trim() || kept;
    setExcerpt(selected.length >= 3 ? selected.slice(0, EXCERPT_MAX) : '');
    (field.current ?? panel.current)?.focus();
    // A apresentação completa só na primeira vez da sessão (sem armazenamento, a curta).
    setIntro(!storedText('session', INTRO_KEY) && storeText('session', INTRO_KEY, '1') ? 0 : INTRO.length - 1);
    setThinking(true);
    load(AI_FILES.index)
      .then((text) => {
        setEntries(intentEntries(JSON.parse(text)));
        setNoIndex(false);
      })
      .catch(() => {
        // Sem o índice, ela não sabe o que destacar: diz isso, em vez de "não achei nada".
        setEntries([]);
        setNoIndex(true);
      })
      .finally(() => setThinking(false));
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close();
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      // Um botão que abre o console (data-ai-open) troca a tarefa: não fecha.
      const opener = (target as Element).closest?.('[data-ai-open]');
      if (!panel.current?.contains(target) && !fab.current?.contains(target) && !opener) close(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open, close, settleDown]);

  // A página aberta, quando é uma diretriz, um padrão ou um estilo: vai junto com a tarefa.
  const context = useMemo(() => readContext(page?.markdown, entries), [page, entries]);
  // O que a tarefa pede e o Giro não tem; a diretriz que cobre o assunto, se houver, entra no foco.
  // Código colado: ela confere em vez de ler a tarefa.
  const isCode = useMemo(() => looksLikeCode(task), [task]);
  // A leitura da tarefa (ai/ai-intent.ts): o foco e o que o Giro não tem.
  // A plataforma citada na tarefa vale sobre a lembrada.
  const said = isCode ? undefined : platformOf(task);
  const reading = useMemo(
    () => readTask(isCode ? '' : task, entries, context, platform),
    [isCode, task, entries, context, platform],
  );
  const gaps = reading.gaps;
  // `null`: ainda conferindo; `failed`: a conferência não carregou (e não fica "conferindo" para sempre).
  const [review, setReview] = useState<CodeReview | 'failed' | null>(null);
  const checked = review === 'failed' ? undefined : (review ?? undefined);
  useEffect(() => {
    if (!isCode) {
      setReview(null);
      return;
    }
    let alive = true;
    // A conferência traz as props e os tokens: só carrega quando aparece código.
    setThinking(true);
    import('./ai-review')
      .then(({ reviewCode }) => alive && setReview(reviewCode(task)))
      .catch(() => alive && setReview('failed'))
      .finally(() => alive && setThinking(false));
    return () => {
      alive = false;
    };
  }, [isCode, task]);
  // O que a tarefa pede, encontrado no índice. Cada achado novo acende o núcleo.
  const focus: AiFocus[] = useMemo(() => {
    if (isCode) {
      // No React, a conferência dá o nome do componente; no Dart, o widget (`GiroButton`), e
      // a página vai ser a do Flutter.
      const used = new Set(checked?.components ?? []);
      return entries.flatMap((entry) => {
        if (entry.kind !== 'component') return [];
        if (used.has(entry.title)) return [{ title: entry.title, markdown: entry.markdown }];
        const flutter = entry.flutter?.widget && used.has(entry.flutter.widget) ? entry.flutter.markdown : undefined;
        return flutter ? [{ title: entry.title, markdown: flutter }] : [];
      });
    }
    return reading.focus;
  }, [isCode, checked, entries, reading]);
  const missing = gaps.map((gap) => gap.label);
  // As respostas diretas (o token, a prop, a situação no Flutter, o que mudou): ela responde
  // na hora e as leva no texto copiado. No código colado, nenhuma.
  const direct = useMemo(() => (isCode ? { tokens: [], props: [], facts: [] } : reading), [isCode, reading]);
  const answers = useMemo(() => answerLines(direct, SITE), [direct]);

  // A tarefa cita a IA: o modo segue a IA e ela diz por quê. Só na troca, para a pessoa
  // poder voltar o modo à mão.
  const [notice, setNotice] = useState('');
  const noticeTimer = useRef<number | undefined>(undefined);
  const assistant = isCode ? undefined : readAssistant(task);
  const told = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (assistant?.name === told.current) return;
    told.current = assistant?.name;
    if (assistant) {
      const id = pinGuideFor(assistant.name).id;
      setRemembered(id);
      try {
        localStorage.setItem(PIN_STORAGE.assistant, id);
      } catch {
        /* sem armazenamento: só nesta visita */
      }
    }
    if (!assistant || assistant.mode === mode) return;
    setMode(assistant.mode);
    stir(0.4);
    const line = VOICE.assistant(assistant.name, assistant.mode);
    setNotice(line);
    window.clearTimeout(noticeTimer.current);
    // O tempo de digitar a frase e de ler.
    noticeTimer.current = window.setTimeout(() => setNotice(''), readMs(line) + 2500);
  }, [assistant, mode]);
  // A tarefa cita a plataforma: ela lembra para as próximas e diz o que muda. Só na troca.
  useEffect(() => {
    if (!said || said === platform) return;
    setPlatform(said);
    rememberPlatform(said);
    const line = VOICE.platform(said);
    setNotice(line);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(''), readMs(line) + 2500);
  }, [said, platform]);
  useEffect(() => () => window.clearTimeout(noticeTimer.current), []);
  // Ao abrir: se o Giro fixado na IA da pessoa ficou para trás, ela avisa (uma vez por sessão).
  useEffect(() => {
    if (!open) return;
    const pinned = readPinned();
    if (!pinned || pinned.react === versions.react || storedText('session', STALE_KEY)) return;
    if (!storeText('session', STALE_KEY, '1')) return;
    const line = VOICE.stale(pinGuide(pinned.guide)?.where ?? 'na sua IA', pinned.react, versions.react);
    setNotice(line);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(''), readMs(line) + 4000);
  }, [open, versions.react]);
  // O guia para fixar o Giro: o da IA citada na tarefa ou o da lembrada.
  const pin = assistant ? pinGuideFor(assistant.name) : pinGuide(remembered);
  useEffect(() => {
    const keys = new Set([...focus.map((item) => item.markdown), ...answers]);
    if ([...keys].some((key) => !found.current.has(key))) {
      // Enquanto a pessoa digita ou ela pensa, guarda: encontra depois de pensar.
      if (typing || pondering) pendingFound.current = true;
      else {
        stir(0.6);
        react('found');
      }
    }
    found.current = keys;
  }, [focus, answers, typing, pondering]);

  /** O estado final (Pronto ou Erro) com a frase, até dar tempo de ler. */
  const settle = useCallback((next: 'ready' | 'error', line: string) => {
    setState(next);
    setMessage(line);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => {
        setState('rest');
        setMessage('');
      },
      Math.max(2600, line.length * 60 + readMs(line)),
    );
  }, []);
  const fail = useCallback((line: string) => settle('error', line), [settle]);

  // No modo Texto, as instruções, as páginas do foco e os fundamentos principais vão inteiros:
  // baixa antes, para o tamanho mostrado ser o do texto copiado.
  useEffect(() => {
    if (mode !== 'text') return;
    let alive = true;
    setThinking(true);
    Promise.all([load(AI_FILES.instructions), ...textPages(focus).map((item) => load(item.markdown))])
      .then(([text, ...pages]) => {
        if (!alive) return;
        setInstructions(text);
        setAppendix(pages);
      })
      .catch(() => {
        if (!alive) return;
        setAppendix([]);
        // Sem as páginas, o texto copiado sairia incompleto: é erro, e ela avisa.
        fail(VOICE.loadFailed);
      })
      .finally(() => alive && setThinking(false));
    return () => {
      alive = false;
    };
  }, [mode, focus, fail]);

  const copy = async (text: () => Promise<string>, done: string) => {
    const began = Date.now();
    job.current += 1;
    const mine = job.current;
    setState('working');
    setMessage('');
    // Sem as páginas, não há o que copiar: o erro é de baixar, não do navegador.
    let content: string;
    try {
      content = await text();
    } catch {
      if (mine === job.current) fail(VOICE.loadFailed);
      return;
    }
    try {
      // Copia na hora (o navegador só deixa copiar logo depois do clique) e mostra o trabalho
      // até o mínimo de WORK_MS: assim se vê ela trabalhar antes do Pronto.
      await navigator.clipboard.writeText(content);
      await new Promise((resolve) => window.setTimeout(resolve, Math.max(0, WORK_MS - (Date.now() - began))));
      if (mine === job.current) settle('ready', done);
    } catch {
      if (mine === job.current) fail(VOICE.blocked);
    }
  };
  // No código colado, a tarefa é corrigir o que a conferência achou.
  const promptTask = isCode ? reviewTask(task, checked?.lines, checked?.platform) : task;
  // O que vai em todo texto copiado, além da tarefa: a plataforma e o trecho selecionado.
  const extra = {
    // No código colado, a plataforma é a do código (Dart é Flutter), não a lembrada.
    platform: isCode ? (checked?.platform ?? platform) : platform,
    excerpt: excerpt ? { text: excerpt, page: page?.title } : undefined,
  };
  const buildPrompt = async () => {
    if (mode === 'link') return aiPrompt({ task: promptTask, mode, focus, missing, answers, ...extra });
    const [text, ...pages] = await Promise.all([load(AI_FILES.instructions), ...textPages(focus).map((item) => load(item.markdown))]);
    return aiPrompt({ task: promptTask, mode, focus, missing, answers, instructions: text, appendix: pages, ...extra });
  };

  const copyPrompt = () => copy(buildPrompt, VOICE.ready);
  const copyPage = () => page && copy(() => load(page.markdown), VOICE.readyPage(page.title));

  const prompt = aiPrompt({ task: promptTask, mode, focus, missing, answers, instructions, appendix, ...extra });
  const current = MODES.find((entry) => entry.value === mode) ?? MODES[0];
  const size = mode === 'text' && !instructions ? '…' : tokensOf(prompt);
  // Só conversa ("alô", "oi, tudo bem?"): ela responde à pessoa, já durante o ato.
  const chat = isCode ? undefined : smallTalk(task);
  // A pessoa está digitando no console. A fala dela dá lugar a "(Prestando atenção)"
  // e ela ouve; quando a pessoa para, ela responde.
  // Um segredo no meio de uma tarefa: ela só responde depois do ato.
  const attending = open && (typing || pondering || (holding && !chat)) && state === 'rest' && !message;
  // O trabalho manda; depois "encontrou", a escuta enquanto a pessoa digita, a fala dela, a busca e a atenção.
  const persona: PersonaState =
    state !== 'rest'
      ? state
      : open && (holding || (chat && !typing))
        ? // Um segredo, ou a resposta a ele: o anel de quem fala encobriria o ato e a acordaria do cochilo.
          'attention'
        : mood === 'found'
        ? 'found'
        : attending
          ? pondering
            ? 'thinking'
            : 'listening'
          : (speaking && open) || (bubbleTyping && !open)
          ? 'speaking'
          : (mood ?? (thinking && open ? 'thinking' : open || hover || line ? 'attention' : 'rest'));

  // O que ela diz de cada controle.
  const explanations: Record<string, string> = {
    mode:
      mode === 'link'
        ? VOICE.explain.link
        : VOICE.explain.text,
    copy: task.trim()
      ? VOICE.explain.copy
      : VOICE.explain.copyEmpty,
    page: page ? VOICE.explain.page(page.title) : '',
    everything: VOICE.explain.everything,
    instructions: VOICE.explain.instructions,
    tokens: VOICE.explain.tokens,
    pin: VOICE.explain.pin(pin?.where ?? 'na sua IA'),
    ...Object.fromEntries(focus.map((item) => [`focus:${item.title}`, VOICE.explain.focus(item.title)])),
    answer: VOICE.explain.answer,
    excerpt: VOICE.explain.excerpt,
  };

  // O pedido final da apresentação: com um trecho selecionado, o que fazer com ele; numa
  // diretriz, onde a pessoa está.
  const last = intro === INTRO.length - 1;
  const ask = last && excerpt ? VOICE.excerpt : last && context ? VOICE.here(context.title) : INTRO[intro];
  // O que ela encontrou; antes, o que o Giro não tem.
  const reviewed = () => {
    if (review === 'failed') return VOICE.reviewFailed;
    if (!review) return VOICE.reviewing;
    const total = Object.values(review.counts).reduce((sum, count) => sum + count, 0);
    return review.components.length || total ? VOICE.reviewed(review.counts) : VOICE.noGiro;
  };
  // A resposta direta vem primeiro: a situação no Flutter, o token, a prop, o que mudou.
  // A situação no Flutter só é a resposta quando a pergunta é sobre um componente no Flutter.
  // Com a plataforma lembrada e vários achados, ela diz o que achou e os widgets ficam na lista.
  const flutter = said === 'flutter' && focus.length <= 1 ? direct.facts.find((fact) => fact.kind === 'flutter') : undefined;
  const replied = flutter?.kind === 'flutter'
    ? VOICE.flutter(flutter.component, flutter.status, flutter.widget)
    : direct.tokens.length
      ? VOICE.token(direct.tokens)
      : direct.props.length
        ? VOICE.prop(direct.props[0].component, direct.props)
        : direct.facts.some((fact) => fact.kind === 'changelog')
          ? VOICE.changelog(versions)
          : '';
  const answer = isCode
    ? reviewed()
    : [
        missing.length ? VOICE.missing(missing) : '',
        replied,
        focus.length && !replied ? VOICE.found(focus.map((item) => item.title)) : missing.length || replied ? '' : noIndex ? VOICE.noIndex : VOICE.whole,
      ]
        .filter(Boolean)
        .join(' ');

  // A voz da personalidade: o que ela faz, o que cada controle faz e o próximo passo.
  const voice = message
    ? message
    : state === 'working'
      ? VOICE.working
      : explaining && explanations[explaining]
        ? explanations[explaining]
        : notice
          ? notice
          : !task.trim()
            ? ask
            : ((chat && secretReply(chat)) ?? answer);

  // Na apresentação, cada frase digitada espera a leitura e dá lugar à próxima.
  useEffect(() => {
    setSpeaking(true);
    return () => window.clearTimeout(introTimer.current);
  }, [voice]);
  const spoken = () => {
    setSpeaking(false);
    if (voice !== ask || intro >= INTRO.length - 1) return;
    window.clearTimeout(introTimer.current);
    introTimer.current = window.setTimeout(() => setIntro((index) => Math.min(index + 1, INTRO.length - 1)), readMs(voice));
  };

  return (
    <>
      <button
        ref={fab}
        type="button"
        className="aifab hub-glass"
        aria-haspopup="dialog"
        aria-expanded={open}
        // Com o console aberto, ela está lá em cima; o botão some sem animar.
        data-hidden={phase !== 'closed' || undefined}
        onClick={() => setPhase('open')}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        // Só quem chega pelo Tab: o foco que volta ao fechar o console não abre o balão.
        onKeyUp={(event) => event.key === 'Tab' && setHover(true)}
        onBlur={() => setHover(false)}
      >
        {/* Ela é o botão; o nome dele vira a fala dela, num balão ao lado. */}
        <Persona state={persona} size={48} signal={phase === 'closed' ? signal : undefined} secrets="corner" secretsOff={open} />
        <span className="aifab__label">Leve o Giro para a sua IA</span>
        <span className="aifab__bubble hub-glass-leitura" aria-hidden="true" data-show={bubble || undefined}>
          {/* A fala fica no balão enquanto ele some; a cada vez que aparece, ela diz de novo. */}
          {bubbleLine.turn > 0 && (
            <Typed key={bubbleLine.turn} text={bubbleLine.text} onDone={bubbleSaid} onSyllable={() => pulse(PERSONA_MOTION.impulse.syllable)} />
          )}
        </span>
      </button>

      {phase !== 'closed' && (
        <div
          ref={panel}
          className="aiconsole hub-glass-leitura"
          data-phase={phase}
          data-state={state}
          role="dialog"
          tabIndex={-1}
          aria-modal="false"
          aria-labelledby={titleId}
        >
          {/* A moldura fica parada; o conteúdo rola por dentro. */}
          <div className="aiconsole__scroll">
            <header className="aiconsole__head">
              <div className="aiconsole__core" ref={core}>
                <Persona state={persona} size={56} signal={signal} secrets="console" secretsOff={!open} />
              </div>
              <div className="aiconsole__speech">
                {/* O nome é o título do console para o leitor de tela; na vista, quem fala é ela. */}
                <h2 className="sr-only" id={titleId}>
                  Giro para IA
                </h2>
                <p
                  className="aiconsole__say"
                  id={`${titleId}-voice`}
                  role="status"
                  aria-live="polite"
                  data-tone={state === 'ready' ? 'success' : state === 'error' ? 'error' : undefined}
                >
                  {attending ? (
                    // O leitor de tela não ouve a rubrica: ela mudaria a cada pausa de quem digita.
                    <span className="aiconsole__aside" aria-hidden="true">
                      {pondering ? VOICE.pondering : VOICE.attending}
                    </span>
                  ) : (
                    <Typed text={voice} onDone={spoken} onSyllable={() => pulse(PERSONA_MOTION.impulse.syllable)} />
                  )}
                </p>
              </div>
              <Button variant="text" size="sm" iconOnly icon={<CloseIcon />} ariaLabel="Fechar" onClick={() => close()} />
            </header>

            <div className="aiconsole__body">
              {excerpt && (
                <figure className="aiconsole__excerpt" {...explains('excerpt')}>
                  <figcaption>Trecho selecionado{page ? ` em ${page.title}` : ''}</figcaption>
                  <blockquote>{excerpt}</blockquote>
                  <Button
                    variant="text"
                    size="sm"
                    iconOnly
                    icon={<CloseIcon />}
                    ariaLabel="Tirar o trecho selecionado"
                    onClick={() => {
                      setExcerpt('');
                      field.current?.focus();
                    }}
                  />
                </figure>
              )}

              {/* Duas perguntas, nesta ordem. O que levar (o Giro inteiro é o padrão,
                  a tarefa é opcional) e como levar (link ou texto). */}
              <section className="aiconsole__step" aria-labelledby={`${titleId}-what`}>
                <p className="aiconsole__label" id={`${titleId}-what`}>
                  O que levar
                </p>
                <ToggleButton
                  mode="combined"
                  selectionType="single"
                  requireSelection
                  size="sm"
                  value={scope}
                  onValueChange={(value: string) => chooseScope(value as 'whole' | 'task')}
                  items={[
                    { value: 'whole', label: 'O Giro inteiro' },
                    { value: 'task', label: 'Só uma tarefa' },
                  ]}
                />
                <p className="aiconsole__hint">
                  {scope === 'whole'
                    ? 'Componentes, tokens e diretrizes. A IA conhece o Giro antes de você pedir.'
                    : 'Escreva o que vai criar. Eu levo a tarefa e aponto as páginas do Giro que servem.'}
                  {scope === 'task' && (
                    <span className="aiconsole__size">
                      <kbd>{mac ? '⌘' : 'Ctrl'}</kbd>
                      <kbd>↵</kbd>
                    </span>
                  )}
                </p>
                {scope === 'task' && (
                  <div className="aiconsole__composer">
                    <textarea
                      ref={field}
                      className="aiconsole__input"
                      aria-label="O que você vai criar"
                      aria-describedby={`${titleId}-voice`}
                      placeholder="Descreva o que você vai criar…"
                      rows={3}
                      value={draft}
                      onChange={(event) => {
                        // Ela nota a pergunta, o apagar e o colar.
                        const value = event.target.value;
                        const noticed = typedAct(task, value);
                        if (noticed) signal.current.act = noticed;
                        // Uma palavra secreta que acabou de ser digitada.
                        const word = secretWord(task, value);
                        if (word) secret(word.id, word.detail);
                        setDraft(event.target.value);
                        setTyping(true);
                        setPondering(false);
                        setHolding(false);
                        window.clearTimeout(typingTimer.current);
                        window.clearTimeout(ponderTimer.current);
                        // Parou de digitar: pensa um instante; depois encontra (se achou algo
                        // novo) e responde.
                        typingTimer.current = window.setTimeout(() => {
                          // A última palavra também conta quando a pessoa para de digitar
                          // (se escreveu por último; apagar até sobrar uma palavra não conta).
                          const last = value.length > task.length && secretWord(task, `${value} `);
                          if (last) secret(last.id, last.detail);
                          setTyping(false);
                          const talk = !!smallTalk(value);
                          const ponder = () => {
                            // Só conversa: não há o que procurar.
                            if (talk) {
                              pendingFound.current = false;
                              return;
                            }
                            setPondering(true);
                            ponderTimer.current = window.setTimeout(() => {
                              setPondering(false);
                              if (pendingFound.current) {
                                pendingFound.current = false;
                                stir(0.6);
                                react('found');
                              }
                            }, PONDER_MS);
                          };
                          // Com um segredo na tela, ela fica só atenta até ele acabar.
                          const hold = secretUntil.current - Date.now();
                          if (hold <= 0) return ponder();
                          setHolding(true);
                          ponderTimer.current = window.setTimeout(() => {
                            setHolding(false);
                            ponder();
                          }, hold);
                        }, TYPING_MS);
                        setIntro(INTRO.length - 1);
                        stir(PERSONA_MOTION.impulse.key);
                        if (mood !== 'found') react('listening');
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                          event.preventDefault();
                          copyPrompt();
                          return;
                        }
                        // Três Enter seguidos com o campo vazio: ela fica impaciente.
                        if (event.key !== 'Enter' || event.shiftKey || draft.trim()) return;
                        const now = Date.now();
                        enters.current = { count: now - enters.current.at < 2000 ? enters.current.count + 1 : 1, at: now };
                        if (enters.current.count >= 3) {
                          enters.current.count = 0;
                          secret('enter3');
                        }
                      }}
                    />
                    {answers.length > 0 && (
                      <ul className="aiconsole__answers" aria-label="Respostas do Giro" {...explains('answer')}>
                        {direct.tokens.map((token) => (
                          <li key={token.name}>
                            <code>{token.name}</code>
                            <span>{token.description}</span>
                            {token.page && <a href={token.page.markdown.replace(/.md$/, '')}>{token.page.title}</a>}
                          </li>
                        ))}
                        {direct.props.map((prop) => (
                          <li key={`${prop.component}.${prop.name}`}>
                            <code>{prop.name}</code>
                            <span>
                              {prop.component}: {prop.description}
                            </span>
                          </li>
                        ))}
                        {direct.facts.map((fact) => (
                          <li key={fact.id}>
                            <span>
                              {fact.kind === 'flutter'
                                ? VOICE.flutter(fact.component, fact.status, fact.widget)
                                : `@giro-ds/react ${versions.react} · @giro-ds/tokens ${versions.tokens} · flutter_giro ${versions.flutter}`}
                            </span>
                            <a href={fact.href}>{fact.kind === 'flutter' ? 'Catálogo' : 'Changelog'}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                    {focus.length > 0 && (
                      <ul className="aiconsole__focus" aria-label="Foco da tarefa">
                        {focus.map((item) => (
                          <li key={item.markdown}>
                            <a href={item.markdown} target="_blank" rel="noopener noreferrer" {...explains(`focus:${item.title}`)}>
                              {item.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </section>

              <section className="aiconsole__step" aria-labelledby={`${titleId}-how`}>
                <p className="aiconsole__label" id={`${titleId}-how`}>
                  Como levar
                </p>
                <span className="aiconsole__explain" {...explains('mode')}>
                  <ToggleButton
                    mode="combined"
                    selectionType="single"
                    requireSelection
                    size="sm"
                    value={mode}
                    onValueChange={(value: string) => {
                      setMode(value as AiMode);
                      stir(0.4);
                    }}
                    items={MODES.map((entry) => ({ value: entry.value, label: entry.label }))}
                  />
                </span>
                <p className="aiconsole__hint">
                  {current.hint} <span className="aiconsole__size">{size}</span>
                </p>
              </section>

              <div className="aiconsole__bar">
                <span className="aiconsole__explain" {...explains('copy')}>
                  <Button loading={state === 'working'} onClick={copyPrompt}>
                    {state === 'ready'
                      ? 'Copiado'
                      : `Copiar ${scope === 'task' ? 'a tarefa' : 'o Giro'} ${mode === 'link' ? 'com links' : 'em texto'}`}
                  </Button>
                </span>
              </div>

              {/* O resto fica a um clique. */}
              <details className="aiconsole__more">
                <summary>Mais opções</summary>
                <div className="aiconsole__more-body">
                  <div className="aiconsole__extras">
                    <p className="aiconsole__label">Leve também</p>
                    <div className="aiconsole__chips">
                      {page && (
                        <button type="button" className="aiconsole__chip" onClick={copyPage} {...explains('page')}>
                          Esta página <span>{page.title}</span>
                        </button>
                      )}
                      <a className="aiconsole__chip" href={pinHref(pin)} {...explains('pin')}>
                        <PinIcon /> Fixar {pin?.where ?? 'na sua IA'}
                      </a>
                      <a className="aiconsole__chip aiconsole__chip--file" href={AI_FILES.everything} download {...explains('everything')}>
                        <ArrowIcon down /> giro-completo.md
                      </a>
                      <a
                        className="aiconsole__chip aiconsole__chip--file"
                        href={AI_FILES.instructions}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...explains('instructions')}
                      >
                        <ArrowIcon /> instrucoes.md
                      </a>
                      <a
                        className="aiconsole__chip aiconsole__chip--file"
                        href={AI_FILES.tokens}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...explains('tokens')}
                      >
                        <ArrowIcon /> tokens.md
                      </a>
                    </div>
                  </div>
                  <p className="aiconsole__foot">
                    @giro-ds/react {versions.react} · @giro-ds/tokens {versions.tokens} · flutter_giro {versions.flutter}
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
