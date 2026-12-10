import { Callout } from '@giro-ds/react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

import flutterData from '../../../../../packages/flutter/components.json';

/** Componentes da lista Flutter, na ordem dela (a mesma de sampleSections no Widgetbook). */
export const FLUTTER_SECTIONS = Object.entries(flutterData.components)
  .filter(([, info]) => info.status !== 'missing')
  .map(([name]) => name)
  .sort((a, b) => a.localeCompare(b));

const SRC = '/widgetbook/?amostra=componentes';

/**
 * A lista de componentes do Flutter: a página "amostra" do Widgetbook num quadro. Ela lê a
 * marca que o Playground guarda no navegador e o tema do Hub (mesmo endereço), então muda junto
 * com o painel. O salto do menu "Ir para o componente" vai por mensagem (jump).
 */
const FlutterList = forwardRef(function FlutterList(_, ref) {
  const frame = useRef(null);
  const [state, setState] = useState('checking'); // checking | ready | missing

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

  useImperativeHandle(ref, () => ({
    jump: (name) => frame.current?.contentWindow?.postMessage(`giro-jump:${name}`, window.location.origin),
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
    <div className="pg-flutter">
      <iframe
        ref={frame}
        className="pg-flutterFrame"
        src={SRC}
        title="Componentes Flutter do Giro com a marca do painel"
        loading="lazy"
      />
    </div>
  );
});

export default FlutterList;
