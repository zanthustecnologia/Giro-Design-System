import { Select } from '@giro-ds/react';
import { useEffect, useState } from 'react';

import { PIN_STORAGE } from '../../lib/ai-pin';

interface Props {
  guides: { id: string; name: string }[];
}

const PARAM = 'ia';

/**
 * Escolhe a IA na página Fixe o Giro na sua IA, com o Select do Giro. Os guias já estão na
 * página (`[data-pin-guide]`); aqui só mostra um. A escolha vem da URL (`?ia=claude`) ou da
 * última IA que a pessoa usou (a mesma memória do "Usar com IA"), e volta para os dois.
 */
export default function PinSwitch({ guides }: Props) {
  const [guide, setGuide] = useState(guides[0].id);

  useEffect(() => {
    const known = (id: string | null) => (id && guides.some((item) => item.id === id) ? id : null);
    let remembered: string | null = null;
    try {
      remembered = localStorage.getItem(PIN_STORAGE.assistant);
    } catch {
      /* sem armazenamento: fica a primeira */
    }
    const chosen = known(new URLSearchParams(window.location.search).get(PARAM)) ?? known(remembered);
    if (chosen) setGuide(chosen);
  }, [guides]);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-pin-guide]').forEach((panel) => {
      panel.hidden = panel.dataset.pinGuide !== guide;
    });
    // Para o script da página saber em qual IA a pessoa fixou (nome diferente do dos painéis).
    document.documentElement.dataset.pinChoice = guide;
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, guide);
    window.history.replaceState(null, '', url);
  }, [guide]);

  return (
    <Select
      variant="text"
      label="Sua IA"
      items={guides.map((item) => ({ value: item.id, text: item.name }))}
      value={guide}
      onValueChange={(value) => {
        const id = Array.isArray(value) ? value[0] : value;
        if (!id) return;
        setGuide(id);
        try {
          localStorage.setItem(PIN_STORAGE.assistant, id);
        } catch {
          /* sem armazenamento: só nesta visita */
        }
      }}
    />
  );
}
