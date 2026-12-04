import { ToggleButton } from '@giro-ds/react';
import { useEffect, useState } from 'react';

const PLATFORMS = [
  { value: 'react', label: 'React' },
  { value: 'flutter', label: 'Flutter' },
];
const DEFAULT = PLATFORMS[0].value;
const PARAM = 'plataforma';

/**
 * Troca a plataforma do Comece aqui com o ToggleButton do Giro. Os passos de cada
 * plataforma já estão na página (`[data-start-platform]`); aqui só mostra um e esconde o
 * outro, e guarda a escolha na URL (`?plataforma=flutter`) para o link ser compartilhável.
 */
export default function PlatformSwitch() {
  const [platform, setPlatform] = useState(DEFAULT);

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get(PARAM);
    if (fromUrl && PLATFORMS.some((item) => item.value === fromUrl)) setPlatform(fromUrl);
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-start-platform]').forEach((panel) => {
      panel.hidden = panel.dataset.startPlatform !== platform;
    });
    const url = new URL(window.location.href);
    if (platform === DEFAULT) url.searchParams.delete(PARAM);
    else url.searchParams.set(PARAM, platform);
    window.history.replaceState(null, '', url);
  }, [platform]);

  return (
    <ToggleButton
      mode="combined"
      selectionType="single"
      requireSelection
      items={PLATFORMS}
      value={platform}
      onValueChange={(value) => value && setPlatform(value)}
    />
  );
}
