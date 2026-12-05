import { ToggleButton } from '@giro-ds/react';
import { useEffect, useState } from 'react';

import { readPlatform, rememberPlatform } from '../lib/ai-pin';

const PLATFORMS = [
  { value: 'react', label: 'React' },
  { value: 'flutter', label: 'Flutter' },
] as const;
type Platform = (typeof PLATFORMS)[number]['value'];
const DEFAULT: Platform = PLATFORMS[0].value;
const PARAM = 'plataforma';
const isPlatform = (value: string | null): value is Platform => PLATFORMS.some((item) => item.value === value);

/**
 * Troca a plataforma do Comece aqui com o ToggleButton do Giro. Os passos de cada
 * plataforma já estão na página (`[data-start-platform]`); aqui só mostra um e esconde o
 * outro, e guarda a escolha na URL (`?plataforma=flutter`) para o link ser compartilhável.
 * A escolha também fica lembrada (lib/ai-pin.ts): o Usar com IA passa a falar dessa plataforma.
 */
export default function PlatformSwitch() {
  const [platform, setPlatform] = useState<Platform>(DEFAULT);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get(PARAM);
    const chosen = isPlatform(fromUrl) ? fromUrl : readPlatform();
    if (chosen) setPlatform(chosen);
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-start-platform]').forEach((panel) => {
      panel.hidden = panel.dataset.startPlatform !== platform;
    });
    // Sempre na URL, também o React: sem ela, quem abre o link veria a plataforma lembrada no
    // navegador dele, não a de quem compartilhou.
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, platform);
    window.history.replaceState(null, '', url);
  }, [platform]);

  return (
    <ToggleButton
      mode="combined"
      selectionType="single"
      requireSelection
      items={[...PLATFORMS]}
      value={platform}
      onValueChange={(value) => {
        if (!isPlatform(value)) return;
        setPlatform(value);
        rememberPlatform(value);
      }}
    />
  );
}
