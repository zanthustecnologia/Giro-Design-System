import { Button, ToggleButton } from '@giro-ds/react';
import { useEffect, useRef, useState, type MutableRefObject } from 'react';

import Persona, { type PersonaAct, type PersonaSignal } from './Persona';
import Typed from './Typed';
import { PERSONA_MOTION, PERSONA_ORDER, PERSONA_STATES, type PersonaState } from '../../lib/persona';
import { cuesFor, forceMood, secretsStill, SECRETS, type SecretId } from '../../lib/persona-secrets';
import { SECRET_GROUPS, SECRET_NOTES } from '../../lib/persona-secrets-studio';
import { setSketch, sketch, typedAct } from '../../lib/persona-sketch';
import { readMs, VOICE } from '../../lib/persona-voice';

/**
 * RASCUNHO (branch sketch/persona-viva, não vai para merge): o estúdio da personalidade, só
 * ela, sem o resto do Hub. Grande no centro e nos tamanhos de verdade ao lado; estados, atos,
 * as chaves de olhos e corpo macio, e o tema. Plano em docs/persona-viva.md.
 */

/**
 * A voz dela: as mesmas falas do console (lib/persona-voice.ts), digitadas no ritmo de quem
 * fala. `state` é o estado que fica enquanto ela fala (sem ele, ela fala em Falando e depois
 * volta a Atenção).
 */
const LINES: { label: string; lines: string[]; state?: PersonaState }[] = [
  { label: 'Apresentar-se', lines: VOICE.intro },
  { label: 'Explicar um controle', lines: [VOICE.explain.copy] },
  { label: 'Responder um token', lines: [VOICE.token([{ name: '--color-text-alert', description: 'Texto contextual de alerta' }])], state: 'found' },
  { label: 'Encontrou', lines: [VOICE.found(['Button', 'Select'])], state: 'found' },
  { label: 'Conferindo código', lines: [VOICE.reviewing], state: 'thinking' },
  { label: 'Montando', lines: [VOICE.working], state: 'working' },
  { label: 'Pronto', lines: [VOICE.ready], state: 'ready' },
  { label: 'Bloqueou', lines: [VOICE.blocked], state: 'error' },
];

/** Batidas de quem fala (sílabas) e de quem digita (teclas). */
const BEAT_MS: Partial<Record<PersonaState, number>> = { speaking: 110, listening: 170 };

/** Os atos, em grupos. `state` é o estado em que o ato faz sentido (o padrão é Repouso). */
const ACT_GROUPS: { label: string; acts: { act: PersonaAct; label: string; state?: PersonaState }[] }[] = [
  {
    label: 'Sozinha',
    acts: [
      { act: 'look', label: 'Olhar em volta' },
      { act: 'hop', label: 'Pulinho' },
      { act: 'stretch', label: 'Espreguiçar' },
      { act: 'wiggle', label: 'Balançar' },
      { act: 'spinring', label: 'Empurrar o anel' },
      { act: 'peek', label: 'Espiar' },
      { act: 'blink2', label: 'Piscadinha' },
      { act: 'fly', label: 'Seguir uma mosca' },
      { act: 'hum', label: 'Cantarolar' },
      { act: 'idea', label: 'Ter uma ideia' },
      { act: 'squish', label: 'Massinha' },
      { act: 'nodoff', label: 'Quase cochilar' },
      { act: 'sneeze', label: 'Espirrar' },
      { act: 'doze', label: 'Bocejar e cochilar' },
      { act: 'wake', label: 'Acordar' },
    ],
  },
  {
    label: 'Nota você',
    acts: [
      { act: 'copied', label: 'Copiou' },
      { act: 'welcome', label: 'Voltou à aba' },
      { act: 'dizzy', label: 'Rolou rápido' },
      { act: 'curious', label: 'Perguntou', state: 'listening' },
      { act: 'erase', label: 'Apagou', state: 'listening' },
      { act: 'paste', label: 'Colou', state: 'listening' },
      { act: 'poke', label: 'Cutucar' },
      { act: 'shy', label: 'Tímida' },
      { act: 'startle', label: 'Susto' },
    ],
  },
  {
    label: 'Humor',
    acts: [
      { act: 'wary', label: 'Depois de um erro' },
      { act: 'glad', label: 'Depois de um Pronto' },
    ],
  },
];

/** Os segredos, na ordem do registro: o número é a posição. */
const SECRET_LIST = (Object.keys(SECRETS) as SecretId[]).map((id, index) => ({ id, n: index + 1, ...SECRET_NOTES[id] }));
/** As cores de exemplo para o segredo da cor (a última é quase o fundo: ganha o contorno). */
const PAINT_TOKENS = [
  { value: '--color-text-alert', label: 'Alerta' },
  { value: '--color-text-success', label: 'Sucesso' },
  { value: '--color-text-primary', label: 'Texto' },
  { value: '--color-background-default', label: 'Fundo' },
];

/** Os tamanhos em que ela aparece no Hub. */
const SIZES = [
  { size: 28, where: 'Canto' },
  { size: 48, where: 'Console' },
  { size: 88, where: 'Recepção' },
];

export default function PersonaStudio() {
  const [state, setState] = useState<PersonaState>('rest');
  const [playing, setPlaying] = useState(false);
  const [eyes, setEyes] = useState(true);
  const [big, setBig] = useState(true);
  const [soft, setSoft] = useState(true);
  const [dark, setDark] = useState(false);
  // Os segredos: os gatilhos de verdade na grande, a cor de exemplo e o aviso de movimento reduzido.
  const [secretsOn, setSecretsOn] = useState(false);
  const [paintToken, setPaintToken] = useState(PAINT_TOKENS[0].value);
  const [still, setStill] = useState(false);
  // O campo de conversa: digitando nele, ela ouve de verdade (sem a digitação simulada).
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef<number | undefined>(undefined);
  // Um sinal por personalidade: o ato e as batidas vão para todas.
  const signals = useRef<MutableRefObject<PersonaSignal>[]>([...Array(SIZES.length + 1)].map(() => ({ current: { impulse: 0 } })));
  const timers = useRef<number[]>([]);
  // A voz: a frase da vez (n muda a cada fala, para a mesma frase ser digitada de novo).
  const [voice, setVoice] = useState({ text: VOICE.intro[VOICE.intro.length - 1], n: 0 });
  const talking = useRef(false);
  const hold = useRef<PersonaState | undefined>(undefined);
  const heard = useRef<(() => void) | undefined>(undefined);
  // Cada roteiro (conversa, fala) tem um número; parar troca o número e os passos pendentes desistem.
  const run = useRef(0);

  useEffect(() => {
    setEyes(sketch.eyes);
    setBig(sketch.eyeStyle === 'big');
    setSoft(sketch.soft);
    setDark(document.documentElement.dataset.theme === 'dark');
    setStill(secretsStill());
  }, []);

  const stop = () => {
    run.current += 1;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    setPlaying(false);
  };

  /** Espera; diz se o roteiro ainda vale. */
  const wait = (ms: number, id: number) =>
    new Promise<boolean>((resolve) => timers.current.push(window.setTimeout(() => resolve(run.current === id), ms)));
  /** Fala uma frase e espera terminar de digitar; diz se o roteiro ainda vale. */
  const say = (text: string, id: number, state?: PersonaState) =>
    new Promise<boolean>((resolve) => {
      if (run.current !== id) return resolve(false);
      heard.current = () => resolve(run.current === id);
      talking.current = true;
      hold.current = state;
      setState(state ?? 'speaking');
      setVoice((current) => ({ text, n: current.n + 1 }));
    });
  // Cada sílaba digitada é uma batida nela.
  const syllable = () => {
    if (!talking.current) return;
    signals.current.forEach(({ current: signal }) => (signal.impulse = Math.max(signal.impulse, PERSONA_MOTION.impulse.syllable)));
  };
  const spoken = () => {
    if (!talking.current) return;
    talking.current = false;
    if (!hold.current) setState((current) => (current === 'speaking' ? 'attention' : current));
    const resolve = heard.current;
    heard.current = undefined;
    resolve?.();
  };
  const speak = async (lines: string[], state?: PersonaState) => {
    stop();
    const id = run.current;
    for (const [index, line] of lines.entries()) {
      if (!(await say(line, id, state))) return;
      if (index < lines.length - 1 && !(await wait(readMs(line), id))) return;
    }
  };
  useEffect(() => stop, []);

  // Ouvindo: alguém digitando de verdade, palavra a palavra (3 a 8 teclas), com pausas.
  useEffect(() => {
    if (state !== 'listening' || typing) return;
    let id = 0;
    const word = (left: number) => {
      signals.current.forEach(({ current: signal }) => (signal.impulse = Math.min(1, signal.impulse + PERSONA_MOTION.impulse.key)));
      const pause = left > 1 ? 90 + Math.random() * 110 : Math.random() < 0.35 ? 900 + Math.random() * 700 : 250 + Math.random() * 250;
      id = window.setTimeout(() => word(left > 1 ? left - 1 : 3 + Math.floor(Math.random() * 6)), pause);
    };
    word(5);
    return () => window.clearTimeout(id);
  }, [state, typing]);

  // Falando pelo botão de estado (sem frase): sílabas simuladas enquanto o estado estiver na vez.
  useEffect(() => {
    const beat = state === 'speaking' && !talking.current ? BEAT_MS.speaking : undefined;
    if (!beat) return;
    const id = window.setInterval(() => {
      if (Math.random() < 0.8)
        signals.current.forEach(({ current: signal }) => (signal.impulse = Math.max(signal.impulse, PERSONA_MOTION.impulse.syllable)));
    }, beat);
    return () => window.clearInterval(id);
  }, [state]);

  // Uma conversa de exemplo, de abrir o console até copiar, com a voz dela.
  const play = async () => {
    stop();
    const id = run.current;
    setPlaying(true);
    const enter = (next: PersonaState, ms: number) => {
      setState(next);
      return wait(ms, id);
    };
    const steps: (() => Promise<boolean>)[] = [
      () => enter('attention', 700),
      ...VOICE.intro.flatMap((line) => [() => say(line, id), () => wait(readMs(line), id)]),
      () => enter('listening', 2200),
      () => enter('thinking', 1300),
      () => say(VOICE.found(['Button', 'Select']), id, 'found'),
      () => wait(1500, id),
      () => say(VOICE.working, id, 'working'),
      () => wait(1100, id),
      () => say(VOICE.ready, id, 'ready'),
      () => wait(2400, id),
    ];
    for (const step of steps) if (!(await step())) return;
    setState('rest');
    setPlaying(false);
  };

  // Um segredo, sem o gesto nem o contexto: a sequência dele, a cor escolhida ou o humor por 30 s.
  const secret = (id: SecretId) => {
    stop();
    setState('rest');
    const { demo } = SECRET_NOTES[id];
    if (demo === 'paint') {
      signals.current.forEach(({ current: signal }) => (signal.paint = `var(${paintToken})`));
      return;
    }
    if (demo === 'mood') forceMood(id);
    const cues = Array.isArray(demo) ? demo : cuesFor(id);
    signals.current.forEach(({ current: signal }) => (signal.cues = cues));
  };

  const send = (name: PersonaAct) => signals.current.forEach(({ current: signal }) => (signal.act = name));
  const act = (name: PersonaAct, next: PersonaState = 'rest') => {
    stop();
    setState(next);
    send(name);
  };

  // Conversa de verdade: cada tecla é um estímulo; ela nota pergunta, apagar e colar. Parou de
  // digitar por um tempo, volta ao repouso.
  const type = (value: string) => {
    stop();
    const noticed = typedAct(text, value);
    if (noticed) send(noticed);
    signals.current.forEach(({ current: signal }) => (signal.impulse = Math.min(1, signal.impulse + PERSONA_MOTION.impulse.key)));
    setText(value);
    setTyping(true);
    setState('listening');
    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(() => {
      setTyping(false);
      setState('rest');
    }, 2500);
  };
  useEffect(() => () => window.clearTimeout(typingTimer.current), []);

  return (
    <div className="pstudio">
      <div className="pstudio__stage">
        <Persona state={state} size={320} signal={signals.current[0]} secrets={secretsOn ? 'studio' : undefined} />
        {/* A caixa de voz, como no console: o tom muda no Pronto e no erro. */}
        <p
          className="pstudio__voice"
          role="status"
          aria-live="polite"
          data-tone={state === 'ready' ? 'success' : state === 'error' ? 'error' : undefined}
        >
          <Typed key={voice.n} text={voice.text} onDone={spoken} onSyllable={syllable} />
        </p>
        <p className="pstudio__now">
          {PERSONA_STATES[state].label}
        </p>
      </div>
      <ul className="pstudio__sizes">
        {SIZES.map(({ size, where }, index) => (
          <li key={size}>
            <Persona state={state} size={size} signal={signals.current[index + 1]} />
            <span>
              {where}, {size} px
            </span>
          </li>
        ))}
      </ul>
      <div className="pstudio__controls">
        <div className="pstudio__row" role="group" aria-label="Estados">
          {PERSONA_ORDER.map((name) => (
            <ToggleButton
              key={name}
              mode="simple"
              size="sm"
              label={PERSONA_STATES[name].label}
              pressed={state === name}
              onPressedChange={() => {
                stop();
                setState(name);
              }}
            />
          ))}
          <Button size="sm" variant="outlined" loading={playing} onClick={play}>
            Ver uma conversa
          </Button>
        </div>
        <div className="pstudio__row" role="group" aria-label="Voz">
          <span className="pstudio__label">Voz</span>
          {LINES.map(({ label, lines, state: next }) => (
            <Button key={label} size="sm" variant="text" onClick={() => speak(lines, next)}>
              {label}
            </Button>
          ))}
        </div>
        {ACT_GROUPS.map((group) => (
          <div key={group.label} className="pstudio__row" role="group" aria-label={group.label}>
            <span className="pstudio__label">{group.label}</span>
            {group.acts.map(({ act: name, label, state: next }) => (
              <Button key={name} size="sm" variant="text" onClick={() => act(name, next)}>
                {label}
              </Button>
            ))}
          </div>
        ))}
        <section className="pstudio__secrets" aria-label="Segredos">
          <div className="pstudio__row">
            <span className="pstudio__label">Segredos</span>
            <ToggleButton mode="simple" size="sm" label="Segredos ligados" pressed={secretsOn} onPressedChange={setSecretsOn} />
            <ToggleButton
              mode="combined"
              selectionType="single"
              requireSelection
              size="sm"
              value={paintToken}
              onValueChange={(value: string) => setPaintToken(value)}
              items={PAINT_TOKENS}
            />
          </div>
          <p className="pstudio__hint">
            Cada botão mostra o segredo na hora. Com a chave Segredos ligados, os gatilhos de verdade valem na grande, como na
            recepção: segurar, puxar, cliques, teclado, tema e janela. A cor é a escolhida ao lado.
            {still && ' O movimento reduzido está ligado: nada dispara sozinho e ela fica parada.'}
          </p>
          {SECRET_GROUPS.map((group) => (
            <div key={group} className="pstudio__group" role="group" aria-label={`Segredos: ${group}`}>
              <span className="pstudio__label">{group}</span>
              <ul className="pstudio__secret-list">
                {SECRET_LIST.filter((item) => item.group === group).map((item) => (
                  <li key={item.id}>
                    <Button size="sm" variant="text" onClick={() => secret(item.id)}>
                      {`${item.n} · ${item.name}`}
                    </Button>
                    <small>{item.trigger}</small>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <div className="pstudio__try">
          <label className="pstudio__label" htmlFor="pstudio-talk">
            Converse com ela
          </label>
          <textarea
            id="pstudio-talk"
            className="pstudio__input"
            rows={2}
            value={text}
            placeholder="Digite, termine com ?, apague bastante ou cole um texto grande…"
            onChange={(event) => type(event.target.value)}
          />
          <p className="pstudio__hint">
            Selecione um trecho desta frase e copie com Ctrl+C. Clique nela várias vezes seguidas. Pare o ponteiro em cima dela
            grande. Troque de aba e volte depois de 8 segundos. No canto (28 px), as brincadeiras não acontecem.
          </p>
        </div>
        <div className="pstudio__row" role="group" aria-label="Rascunho">
          <ToggleButton
            mode="simple"
            size="sm"
            label="Olhos"
            pressed={eyes}
            onPressedChange={(pressed) => {
              setEyes(pressed);
              setSketch({ eyes: pressed });
            }}
          />
          <ToggleButton
            mode="simple"
            size="sm"
            label="Olhos grandes"
            pressed={big}
            onPressedChange={(pressed) => {
              setBig(pressed);
              setSketch({ eyeStyle: pressed ? 'big' : 'dots' });
            }}
          />
          <ToggleButton
            mode="simple"
            size="sm"
            label="Corpo macio"
            pressed={soft}
            onPressedChange={(pressed) => {
              setSoft(pressed);
              setSketch({ soft: pressed });
            }}
          />
          <ToggleButton
            mode="simple"
            size="sm"
            label="Tema escuro"
            pressed={dark}
            onPressedChange={(pressed) => {
              setDark(pressed);
              if (pressed) document.documentElement.dataset.theme = 'dark';
              else delete document.documentElement.dataset.theme;
              try {
                localStorage.setItem('giro-hub-theme', pressed ? 'dark' : 'light');
              } catch {
                // Sem armazenamento: vale só agora.
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
