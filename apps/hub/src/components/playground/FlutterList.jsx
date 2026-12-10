import { Callout } from '@giro-ds/react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

import flutterData from '../../../../../packages/flutter/components.json';

/** Componentes da lista Flutter, na ordem dela (a mesma de sampleSections no Widgetbook). */
export const FLUTTER_SECTIONS = Object.entries(flutterData.components)
  .filter(([, info]) => info.status !== 'missing')
  .map(([name]) => name)
  .sort((a, b) => a.localeCompare(b));

const SRC = '/widgetbook/?amostra=componentes';
/** Altura do header fixo: o salto deixa o componente logo abaixo dele, como na lista React. */
const HEADER = 102;

/**
 * A lista de componentes do Flutter: a página "amostra" do Widgetbook num quadro. Ela lê a
 * marca que o Playground guarda no navegador e o tema do Hub (mesmo endereço), então muda junto
 * com o painel.
 *
 * Rola com a página, como a lista React: o quadro tem o tamanho da janela e fica preso no topo
 * (por baixo do header de vidro), dentro de uma caixa com a altura da lista inteira (o Flutter diz
 * qual é). A cada rolagem, o quadro recebe quanto a caixa já passou do topo e a lista acompanha.
 * A roda do mouse sobre o quadro rola a página sozinha: a lista não rola por conta própria.
 * Uma lista Flutter da altura inteira não serve: o navegador não desenha uma tela desse tamanho.
 */
const FlutterList = forwardRef(function FlutterList(_, ref) {
  const box = useRef(null);
  const frame = useRef(null);
  const sections = useRef({});
  const [state, setState] = useState('checking'); // checking | ready | missing
  const [height, setHeight] = useState(null);

  // No dev, o Widgetbook só existe depois de gerado: sem ele, um aviso no lugar do quadro.
  useEffect(() => {
    let alive = true;
    fetch('/widgetbook/index.html', { method: 'HEAD' })
      .then((response) => alive && setState(response.ok ? 'ready' : 'missing'))
      .catch(() => alive && setState('missing'));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (state !== 'ready') return undefined;
    const post = (message) => frame.current?.contentWindow?.postMessage(message, window.location.origin);
    let pending = 0;
    const sync = () => {
      pending = 0;
      const top = box.current?.getBoundingClientRect().top;
      if (top !== undefined) post(`giro-offset:${Math.max(0, -top)}`);
    };
    const schedule = () => {
      if (!pending) pending = requestAnimationFrame(sync);
    };
    const onMessage = (event) => {
      if (event.origin !== window.location.origin || typeof event.data !== 'string') return;
      if (event.data.startsWith('giro-layout:')) {
        const layout = JSON.parse(event.data.slice('giro-layout:'.length));
        sections.current = layout.sections ?? {};
        setHeight(layout.height);
        schedule();
      }
    };
    window.addEventListener('message', onMessage);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener('message', onMessage);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [state]);

  useImperativeHandle(ref, () => ({
    jump: (name) => {
      const offset = sections.current[name];
      if (offset === undefined || !box.current) return;
      const top = box.current.getBoundingClientRect().top + window.scrollY + offset - HEADER;
      window.scrollTo({ top, behavior: 'smooth' });
    },
  }));

  if (state === 'missing') {
    return (
      <div className="pg-flutter">
        <Callout
          variant="brand"
          text="O Widgetbook ainda não foi gerado. Rode pnpm build:widgetbook (em apps/hub) e recarregue a página."
        />
      </div>
    );
  }
  if (state === 'checking') return <div className="pg-flutter" />;
  return (
    <div ref={box} className="pg-flutter" style={height ? { height } : undefined}>
      <iframe
        ref={frame}
        className="pg-flutterFrame"
        src={SRC}
        title="Componentes Flutter do Giro com a marca do painel"
      />
    </div>
  );
});

export default FlutterList;
