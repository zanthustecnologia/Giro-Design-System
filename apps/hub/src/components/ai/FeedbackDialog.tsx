import { Button, TextArea, TextField, ToggleButton } from '@giro-ds/react';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react';

import Persona, { type PersonaSignal } from './Persona';
import Typed from './Typed';
import {
  FEEDBACK_LABELS,
  FEEDBACK_MESSAGE_MAX,
  FEEDBACK_TYPES,
  feedbackContext,
  looksLikeEmail,
  sendFeedback,
  type FeedbackType,
} from '../../lib/feedback';
import { PERSONA_MOTION, type PersonaState } from '../../lib/persona';
import { VOICE } from '../../lib/persona-voice';
import { FEEDBACK_URL } from '../nav';

type Phase = 'closed' | 'opening' | 'open' | 'closing';
type Status = 'idle' | 'sending' | 'sent' | 'failed';

/** O tamanho dela no centro e no botão do canto (ai-fab.css). */
const SIZE = 88;
const CORNER = 48;
/** Ao digitar, ela escuta por um instante. */
const LISTEN_MS = 1200;
/** A mensagem é o campo que importa: começa com espaço para um parágrafo. */
const MESSAGE_HEIGHT = 160;
/** O contador aparece só perto do limite (a partir de 90%). */
const COUNT_FROM = 0.9;
/** O envio leva pelo menos isto, para ela mostrar que trabalhou. */
const SENDING_MS = 700;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** O tempo e as curvas dos tokens de movimento do Giro, lidos do CSS. */
const timing = () => {
  const css = getComputedStyle(document.documentElement);
  const ms = (name: string) => {
    const value = css.getPropertyValue(name).trim();
    return value.endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000 || 320;
  };
  return {
    page: ms('--motion-duration-page'),
    fast: ms('--motion-duration-collapse'),
    enter: css.getPropertyValue('--motion-easing-enter').trim() || 'ease-out',
    exit: css.getPropertyValue('--motion-easing-exit').trim() || 'ease-in',
  };
};

/** De onde ela sai: o círculo do botão do canto ou, sem ele, o botão que abriu. */
const originOf = (opener: Element | null) => {
  const fab = document.querySelector('.aifab')?.getBoundingClientRect();
  const rect = fab && fab.width > 0 ? fab : opener?.getBoundingClientRect();
  if (!rect) return { x: window.innerWidth / 2, y: window.innerHeight / 2, r: 0 };
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, r: Math.min(rect.width, rect.height) / 2 };
};

const CloseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/**
 * O feedback do Hub. Qualquer elemento com `data-feedback-open` abre: o círculo de vidro do
 * botão do canto cresce até cobrir a tela, e a Chu vai do canto para o centro. Ela pede a
 * mensagem e envia ao Google Forms do Giro (lib/feedback.ts), com a página, o tema e a
 * plataforma. Ao fechar, o círculo encolhe e ela volta para o canto.
 *
 * É um diálogo modal: o resto da página fica inerte, o foco fica dentro e volta para quem
 * abriu. Fecha no Cancelar, no X e no Esc; um clique fora não fecha, para não perder o que foi escrito. Com movimento reduzido, o vidro só aparece, sem crescer.
 */
export default function FeedbackDialog() {
  const [phase, setPhase] = useState<Phase>('closed');
  const [status, setStatus] = useState<Status>('idle');
  const [voice, setVoice] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [type, setType] = useState<FeedbackType | ''>('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ type?: string; message?: string; email?: string }>({});
  const [context, setContext] = useState({ summary: '', text: '' });

  const root = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Onde o painel estava no último desenho: se a altura muda, ele desliza até o centro novo.
  const panelTop = useRef<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  // Para onde o foco volta ao fechar, depois que a página deixa de ser inerte.
  const returnTo = useRef<HTMLElement | null>(null);
  const signal = useRef<PersonaSignal>({ impulse: 0 });
  const listenTimer = useRef<number | undefined>(undefined);
  // A primeira fala: muda quando quem abriu já marcou Problema (o cartão Problema ou bug da Contribua).
  const hello = useRef<string>(VOICE.feedback.hello);
  const titleId = useId();
  const voiceId = useId();
  const typeId = useId();
  const typeErrorId = useId();

  const say = (text: string) => {
    setVoice(text);
    setSpeaking(true);
  };
  const stir = (amount: number) => {
    signal.current.impulse = Math.min(1, signal.current.impulse + amount);
  };

  // Qualquer [data-feedback-open] abre. Com Ctrl, Cmd ou o botão do meio, o link abre o formulário numa aba.
  // O valor do atributo, se for um dos tipos (data-feedback-open="Problema"), já vem marcado.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest?.<HTMLElement>('[data-feedback-open]');
      if (!target || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      opener.current = target;
      const preset = FEEDBACK_TYPES.find((option) => option === target.dataset.feedbackOpen);
      setType(preset ?? '');
      hello.current = preset === 'Problema' ? VOICE.feedback.problem : VOICE.feedback.hello;
      setContext(feedbackContext());
      setStatus('idle');
      setErrors({});
      setVoice('');
      setPhase((current) => (current === 'closed' ? 'opening' : current));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = useCallback(() => {
    setPhase((current) => (current === 'open' || current === 'opening' ? 'closing' : current));
  }, []);

  // O vidro cresce do botão do canto até cobrir a tela, e ela vai junto até o centro (e volta ao fechar).
  useLayoutEffect(() => {
    if (phase !== 'opening' && phase !== 'closing') return;
    const layer = glass.current;
    const her = core.current;
    if (!layer || !her) return;
    const t = timing();
    const opening = phase === 'opening';
    const finish = () => {
      if (opening) {
        setPhase('open');
        say(hello.current);
        root.current?.querySelector<HTMLTextAreaElement>('textarea')?.focus();
      } else {
        setPhase('closed');
        setMessage('');
        setEmail('');
        setType('');
        setVoice('');
        // Quem abriu pode ter saído da página (o botão do menu do celular, que fecha antes).
        returnTo.current = opener.current?.isConnected ? opener.current : document.querySelector<HTMLElement>('.aifab');
      }
    };

    if (reduced()) {
      const fade = layer.animate([{ opacity: opening ? 0 : 1 }, { opacity: opening ? 1 : 0 }], { duration: t.fast, fill: 'both' });
      content.current?.animate([{ opacity: opening ? 0 : 1 }, { opacity: opening ? 1 : 0 }], { duration: t.fast, fill: 'both' });
      her.animate([{ opacity: opening ? 0 : 1 }, { opacity: opening ? 1 : 0 }], { duration: t.fast, fill: 'both' });
      fade.onfinish = finish;
      return () => fade.cancel();
    }

    const o = originOf(opener.current);
    const far = Math.hypot(Math.max(o.x, window.innerWidth - o.x), Math.max(o.y, window.innerHeight - o.y));
    const small = `circle(${o.r}px at ${o.x}px ${o.y}px)`;
    const big = `circle(${far}px at ${o.x}px ${o.y}px)`;
    const at = her.getBoundingClientRect();
    const corner = `translate(${o.x - (at.left + at.width / 2)}px, ${o.y - (at.top + at.height / 2)}px) scale(${CORNER / SIZE})`;
    const easing = opening ? t.enter : t.exit;

    const grow = layer.animate([{ clipPath: opening ? small : big }, { clipPath: opening ? big : small }], {
      duration: t.page,
      easing,
      fill: 'both',
    });
    const flight = her.animate([{ transform: opening ? corner : 'none' }, { transform: opening ? 'none' : corner }], {
      duration: t.page,
      easing,
      fill: 'both',
    });
    // O conteúdo aparece depois que o vidro cobriu a tela, e some antes de ele encolher.
    const fade = content.current?.animate(
      [
        { opacity: 0, transform: 'translateY(8px)' },
        { opacity: 1, transform: 'none' },
      ],
      opening
        ? { duration: t.page, delay: t.page / 2, easing: t.enter, fill: 'both' }
        : { duration: t.fast, easing: t.exit, fill: 'both', direction: 'reverse' },
    );
    grow.onfinish = finish;
    return () => {
      grow.cancel();
      flight.cancel();
      fade?.cancel();
    };
  }, [phase]);

  // Aberto: o resto da página fica inerte e não rola; Esc fecha; Tab não sai do diálogo.
  const visible = phase !== 'closed';
  useEffect(() => {
    if (!visible) return;
    const self = root.current?.closest('astro-island') ?? root.current;
    const asleep = [...document.body.children].filter(
      (element) => element !== self && !element.contains(self) && !element.classList.contains('cursor') && !element.hasAttribute('inert'),
    );
    asleep.forEach((element) => element.setAttribute('inert', ''));
    const html = document.documentElement;
    const gutter = window.innerWidth - html.clientWidth;
    const before = { overflow: html.style.overflow, padding: html.style.paddingRight };
    html.style.overflow = 'hidden';
    if (gutter > 0) html.style.paddingRight = `${gutter}px`;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !root.current) return;
      const focusable = [
        ...root.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), textarea, input, [tabindex]:not([tabindex="-1"])'),
      ].filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      asleep.forEach((element) => element.removeAttribute('inert'));
      html.style.overflow = before.overflow;
      html.style.paddingRight = before.padding;
      returnTo.current?.focus();
      returnTo.current = null;
    };
  }, [visible, close]);

  useEffect(() => () => window.clearTimeout(listenTimer.current), []);

  // O painel fica no centro da tela. Quando a altura muda (um erro aparece, o formulário sai ao
  // enviar), o centro muda junto: ele desliza até o lugar novo, sem pular.
  useLayoutEffect(() => {
    const element = panel.current;
    if (!element) {
      panelTop.current = null;
      return;
    }
    const top = element.getBoundingClientRect().top;
    const before = panelTop.current;
    panelTop.current = top;
    if (phase !== 'open' || before === null || Math.abs(before - top) < 1 || reduced()) return;
    const t = timing();
    element.animate([{ transform: `translateY(${before - top}px)` }, { transform: 'none' }], { duration: t.page, easing: t.enter });
  }, [status, phase, errors]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === 'sending') return;
    const text = message.trim();
    const address = email.trim();
    const problems = {
      type: type ? undefined : 'Escolha o tipo.',
      message: text ? undefined : 'Escreva a mensagem.',
      email: address && !looksLikeEmail(address) ? 'Confira o e-mail.' : undefined,
    };
    setErrors(problems);
    // O primeiro problema, de cima para baixo: ela diz o que falta e o foco vai até lá.
    const first = problems.type
      ? { line: VOICE.feedback.type, at: '.fback__type button' }
      : problems.message
        ? { line: VOICE.feedback.empty, at: 'textarea' }
        : problems.email
          ? { line: VOICE.feedback.email, at: 'input[type="email"]' }
          : undefined;
    if (first) {
      say(first.line);
      stir(0.5);
      root.current?.querySelector<HTMLElement>(first.at)?.focus();
      return;
    }
    setStatus('sending');
    say(VOICE.feedback.sending);
    try {
      await Promise.all([
        sendFeedback({ type: type || undefined, message: text, email: address || undefined, context: context.text }),
        new Promise((resolve) => window.setTimeout(resolve, SENDING_MS)),
      ]);
      setStatus('sent');
      // O que acontece depois: com e-mail o time pode responder; sem, não tem como.
      say(address ? VOICE.feedback.sent : VOICE.feedback.sentAnonymous);
      window.requestAnimationFrame(() => root.current?.querySelector<HTMLElement>('.fback__done button')?.focus());
    } catch {
      setStatus('failed');
      say(VOICE.feedback.failed);
    }
  };

  const persona: PersonaState =
    status === 'sending'
      ? 'working'
      : status === 'sent'
        ? 'ready'
        : status === 'failed' || errors.type || errors.message || errors.email
          ? 'error'
          : listening
            ? 'listening'
            : speaking
              ? 'speaking'
              : 'attention';

  if (!visible) return null;

  return (
    <div
      ref={root}
      className="fback"
      data-phase={phase}
      data-status={status}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={voiceId}
    >
      {/* O vidro: o mesmo do círculo do botão do canto, crescido. Clicar nele não fecha: só o Cancelar, o X e o Esc. */}
      <div ref={glass} className="fback__glass" aria-hidden="true" />
      <div className="fback__stage">
        <div className="fback__panel" ref={panel}>
          <div className="fback__core" ref={core}>
            <Persona state={persona} size={SIZE} signal={signal} />
          </div>
          <h2 className="sr-only" id={titleId}>
            Feedback para o time do Giro
          </h2>
          <p
            className="fback__say"
            id={voiceId}
            role="status"
            aria-live="polite"
            data-tone={status === 'sent' ? 'success' : persona === 'error' ? 'error' : undefined}
          >
            {voice && (
              <Typed
                key={voice}
                text={voice}
                onDone={() => setSpeaking(false)}
                onSyllable={() => {
                  signal.current.impulse = Math.max(signal.current.impulse, PERSONA_MOTION.impulse.syllable);
                }}
              />
            )}
          </p>

          <div className="fback__content" ref={content}>
            {status === 'sent' ? (
              <div className="fback__done">
                <Button onClick={close}>Fechar</Button>
              </div>
            ) : (
              <form className="fback__form" noValidate onSubmit={submit}>
                <div
                  className="fback__type"
                  role="group"
                  aria-labelledby={typeId}
                  aria-describedby={errors.type ? typeErrorId : undefined}
                >
                  <p className="fback__label" id={typeId}>
                    Sobre o quê
                  </p>
                  <ToggleButton
                    mode="combined"
                    selectionType="single"
                    size="sm"
                    value={type}
                    onValueChange={(value: string) => {
                      setType(value as FeedbackType | '');
                      if (value && errors.type) setErrors((current) => ({ ...current, type: undefined }));
                      stir(0.3);
                    }}
                    items={FEEDBACK_TYPES.map((option) => ({ value: option, label: FEEDBACK_LABELS[option] }))}
                  />
                  {errors.type && (
                    <p className="fback__error" id={typeErrorId}>
                      {errors.type}
                    </p>
                  )}
                </div>
                <TextArea
                  label="Mensagem"
                  placeholder={
                    type === 'Problema'
                      ? 'Qual componente, a versão do pacote, o que você fez e o que aconteceu…'
                      : 'O que funcionou, o que faltou, o que não ficou claro…'
                  }
                  value={message}
                  maxLength={FEEDBACK_MESSAGE_MAX}
                  height={MESSAGE_HEIGHT}
                  charCount={message.length >= FEEDBACK_MESSAGE_MAX * COUNT_FROM}
                  error={Boolean(errors.message)}
                  errorMessage={errors.message}
                  onChange={(value: string) => {
                    setMessage(value);
                    if (errors.message) setErrors((current) => ({ ...current, message: undefined }));
                    stir(PERSONA_MOTION.impulse.key);
                    setListening(true);
                    window.clearTimeout(listenTimer.current);
                    listenTimer.current = window.setTimeout(() => setListening(false), LISTEN_MS);
                  }}
                />
                <TextField
                  label="E-mail, caso queira que entremos em contato com você (opcional)"
                  type="email"
                  value={email}
                  error={Boolean(errors.email)}
                  errorMessage={errors.email}
                  onChange={(value: string) => {
                    setEmail(value);
                    if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
                  }}
                />
                <p className="fback__context">{context.summary}</p>
                <div className="fback__actions">
                  {status === 'failed' && (
                    <Button variant="text" href={FEEDBACK_URL} external>
                      Abrir o formulário
                    </Button>
                  )}
                  <Button variant="text" type="button" onClick={close}>
                    Cancelar
                  </Button>
                  <Button type="submit" loading={status === 'sending'}>
                    Enviar
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
        <span className="fback__close">
          <Button variant="text" size="sm" iconOnly icon={<CloseIcon />} ariaLabel="Fechar" onClick={close} />
        </span>
      </div>
    </div>
  );
}
