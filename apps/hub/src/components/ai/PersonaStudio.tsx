import { Button, ListItem, Switch, TextArea, ToggleButton } from '@giro-ds/react';
import { useEffect, useRef, useState, type MutableRefObject, type ReactNode } from 'react';

import Persona, { type PersonaAct, type PersonaSignal } from './Persona';
import Typed from './Typed';
import { PERSONA_LOOK, PERSONA_MOTION, PERSONA_ORDER, PERSONA_STATES, typedAct, type PersonaState } from '../../lib/persona';
import { cuesFor, forceMood, secretsStill, SECRETS, type SecretId } from '../../lib/persona-secrets';
import { SECRET_GROUPS, SECRET_NOTES } from '../../lib/persona-secrets-studio';
import { readMs, VOICE } from '../../lib/persona-voice';

/**
 * O estúdio da Chu (só no servidor de desenvolvimento): ela sozinha, sem o resto do Hub.
 * À esquerda, o palco: ela grande, a voz e os tamanhos de verdade. À direita, o painel, em
 * abas: estados e falas, atos, segredos e aparência (as chaves de comparação e o tema). As decisões estão em docs/persona-viva.md.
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
/** As cores de exemplo para o segredo da cor. */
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

/** As abas do painel. */
const TABS = [
  { value: 'states', label: 'Estados' },
  { value: 'acts', label: 'Atos' },
  { value: 'secrets', label: 'Segredos' },
  { value: 'look', label: 'Aparência' },
];

/** Uma seção do painel: título, um número ou uma ação à direita e o conteúdo. */
function Section({ title, aside, children }: { title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="pstudio__section" aria-label={title}>
      <header className="pstudio__section-head">
        <h2 className="pstudio__section-title">{title}</h2>
        {aside}
      </header>
      {children}
    </section>
  );
}

/** Uma chave do painel: o nome, a explicação e o Switch. */
function Setting({
  id,
  label,
  text,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  text?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="pstudio__setting">
      <label htmlFor={id}>
        <span className="pstudio__setting-name">{label}</span>
        {text && <span className="pstudio__setting-text">{text}</span>}
      </label>
      <Switch id={id} checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

export default function PersonaStudio() {
  const [tab, setTab] = useState('states');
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
    setEyes(PERSONA_LOOK.eyes);
    setBig(PERSONA_LOOK.eyeStyle === 'big');
    setSoft(PERSONA_LOOK.soft);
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

  const setTheme = (pressed: boolean) => {
    setDark(pressed);
    if (pressed) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem('giro-hub-theme', pressed ? 'dark' : 'light');
    } catch {
      // Sem armazenamento: vale só agora.
    }
  };

  return (
    <div className="pstudio">
      {/* O palco: ela grande, a voz e os tamanhos de verdade. */}
      <section className="pstudio__stage" aria-label="Palco">
        <header className="pstudio__bar">
          <div className="pstudio__brand">
            <span className="pstudio__name">Estúdio da Chu</span>
            <span className="pstudio__tag">Servidor local</span>
          </div>
          <p className="pstudio__status" data-state={state}>
            <span className="pstudio__dot" aria-hidden="true" />
            {PERSONA_STATES[state].label}
          </p>
        </header>

        <div className="pstudio__canvas">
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
        </div>

        <footer className="pstudio__sizes">
          <span className="pstudio__caption">Tamanhos reais</span>
          <ul>
            {SIZES.map(({ size, where }, index) => (
              <li key={size}>
                <span className="pstudio__frame">
                  <Persona state={state} size={size} signal={signals.current[index + 1]} />
                </span>
                <span className="pstudio__size">
                  {where} <span>{size} px</span>
                </span>
              </li>
            ))}
          </ul>
        </footer>
      </section>

      {/* O painel: as abas e, em cada uma, as seções. */}
      <aside className="pstudio__panel" aria-label="Controles">
        <div className="pstudio__tabs">
          <ToggleButton
            mode="combined"
            selectionType="single"
            requireSelection
            size="sm"
            value={tab}
            onValueChange={(value: string) => setTab(value)}
            items={TABS}
          />
        </div>

        <div className="pstudio__scroll">
          {tab === 'states' && (
            <>
              <Section
                title="Estado"
                aside={
                  <Button size="sm" variant="outlined" loading={playing} onClick={play}>
                    Ver uma conversa
                  </Button>
                }
              >
                <div className="pstudio__grid" role="group" aria-label="Estados">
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
                </div>
              </Section>

              <Section title="Falas" aside={<span className="pstudio__count">{LINES.length}</span>}>
                <ul className="pstudio__list" role="listbox" aria-label="Falas">
                  {LINES.map(({ label, lines, state: next }) => (
                    <ListItem
                      key={label}
                      variant="text"
                      text={label}
                      subText={lines[lines.length - 1]}
                      customWidth="100%"
                      onClick={() => speak(lines, next)}
                    />
                  ))}
                </ul>
              </Section>

              <Section title="Conversa">
                <TextArea
                  label="Converse com ela"
                  value={text}
                  placeholder="Digite, termine com ?, apague bastante ou cole um texto grande…"
                  resize="vertical"
                  onChange={type}
                />
                <p className="pstudio__hint">
                  Selecione um trecho desta frase e copie com Ctrl+C. Clique nela várias vezes seguidas. Pare o ponteiro em cima
                  dela grande. Troque de aba e volte depois de 8 segundos. No canto (28 px), as brincadeiras não acontecem.
                </p>
              </Section>
            </>
          )}

          {tab === 'acts' &&
            ACT_GROUPS.map((group) => (
              <Section key={group.label} title={group.label} aside={<span className="pstudio__count">{group.acts.length}</span>}>
                <div className="pstudio__grid" role="group" aria-label={group.label}>
                  {group.acts.map(({ act: name, label, state: next }) => (
                    <Button key={name} size="sm" variant="outlined" onClick={() => act(name, next)}>
                      {label}
                    </Button>
                  ))}
                </div>
              </Section>
            ))}

          {tab === 'secrets' && (
            <>
              <Section title="Como testar">
                <Setting
                  id="pstudio-secrets"
                  label="Gatilhos de verdade"
                  text="Valem na grande, como na recepção: segurar, puxar, cliques, teclado, tema e janela."
                  checked={secretsOn}
                  onChange={setSecretsOn}
                />
                <div className="pstudio__field">
                  <span className="pstudio__field-label">Cor do segredo da cor</span>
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
                  Cada item mostra o segredo na hora, sem o gesto.
                  {still && ' O movimento reduzido está ligado: nada dispara sozinho e ela fica parada.'}
                </p>
              </Section>

              {SECRET_GROUPS.map((group) => {
                const items = SECRET_LIST.filter((item) => item.group === group);
                return (
                  <Section key={group} title={group} aside={<span className="pstudio__count">{items.length}</span>}>
                    <ul className="pstudio__list" role="listbox" aria-label={`Segredos: ${group}`}>
                      {items.map((item) => (
                        <ListItem
                          key={item.id}
                          variant="text"
                          text={`${item.n} · ${item.name}`}
                          subText={item.trigger}
                          customWidth="100%"
                          onClick={() => secret(item.id)}
                        />
                      ))}
                    </ul>
                  </Section>
                );
              })}
            </>
          )}

          {tab === 'look' && (
            <>
              <Section title="Comparar">
                <Setting
                  id="pstudio-eyes"
                  label="Olhos"
                  checked={eyes}
                  onChange={(pressed) => {
                    setEyes(pressed);
                    PERSONA_LOOK.eyes = pressed;
                  }}
                />
                <Setting
                  id="pstudio-big"
                  label="Olhos grandes"
                  text="Desligado, os olhos viram pontos."
                  checked={big}
                  onChange={(pressed) => {
                    setBig(pressed);
                    PERSONA_LOOK.eyeStyle = pressed ? 'big' : 'dots';
                  }}
                />
                <Setting
                  id="pstudio-soft"
                  label="Corpo macio"
                  text="O corpo amassa e estica no movimento."
                  checked={soft}
                  onChange={(pressed) => {
                    setSoft(pressed);
                    PERSONA_LOOK.soft = pressed;
                  }}
                />
              </Section>
              <Section title="Tema">
                <Setting id="pstudio-dark" label="Tema escuro" checked={dark} onChange={setTheme} />
              </Section>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
