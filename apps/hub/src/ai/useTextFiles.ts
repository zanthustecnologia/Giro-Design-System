import { useEffect, useState } from 'react';

import { AI_FILES } from './ai-prompt';

interface IUseTextFilesReturn {
  /** As instruções para IA; vazio até chegarem. */
  instructions: string;
  /** As páginas, inteiras, na ordem pedida. */
  appendix: string[];
  loading: boolean;
}

/**
 * Baixa os textos que vão inteiros no modo Texto: as instruções e as páginas da tarefa. Assim o
 * tamanho mostrado é o do texto copiado.
 *
 * O console refaz a lista a cada tecla, quase sempre com as mesmas páginas. O efeito olha para os
 * endereços, não para a lista: rodar a cada tecla faria o React acusar um laço (erro 185).
 * @param active - Se o console está no modo Texto.
 * @param pages - Os endereços das páginas.
 * @param load - Baixa um texto.
 * @param onError - Avisa que os textos não vieram; precisa ser estável (`useCallback`).
 * @returns Os textos e se ainda estão chegando.
 */
export const useTextFiles = (
  active: boolean,
  pages: string[],
  load: (path: string) => Promise<string>,
  onError: () => void,
): IUseTextFilesReturn => {
  const [instructions, setInstructions] = useState('');
  const [appendix, setAppendix] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const paths = [AI_FILES.instructions, ...pages].join('\n');

  useEffect(() => {
    if (!active) return;
    let alive = true;
    setLoading(true);
    Promise.all(paths.split('\n').map((path) => load(path)))
      .then(([text, ...rest]) => {
        if (!alive) return;
        setInstructions(text);
        setAppendix(rest);
      })
      .catch(() => {
        if (!alive) return;
        setAppendix([]);
        onError();
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
      setLoading(false);
    };
  }, [active, paths, load, onError]);

  return { instructions, appendix, loading };
};
