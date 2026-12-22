import { Search, ToggleButton } from '@giro-ds/react';
import { useEffect, useState } from 'react';

const PLATFORMS = [
  { value: 'all', label: 'Todos' },
  { value: 'react', label: 'React' },
  { value: 'flutter', label: 'Flutter' },
];

/** A plataforma no endereço (/componentes?plataforma=flutter), para chegar já filtrado. */
const PARAM = 'plataforma';

/** Normaliza para a busca: minúsculas e sem acento. */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/**
 * Busca e filtro por plataforma do catálogo, com o Search e o ToggleButton do Giro. Os
 * componentes já estão na página (`[data-catalog-item]`); aqui só esconde os que não
 * combinam e mostra o aviso quando nenhum sobra. A plataforma vem do endereço e volta para
 * ele, então o link filtrado pode ser guardado e compartilhado.
 */
export default function CatalogFilter() {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('all');

  // Lê o endereço depois de montar: no servidor não há endereço, e o HTML sai com "Todos".
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get(PARAM);
    if (PLATFORMS.some((entry) => entry.value === wanted)) setPlatform(wanted as string);
  }, []);

  const choosePlatform = (value: string) => {
    setPlatform(value);
    const url = new URL(window.location.href);
    if (value === 'all') url.searchParams.delete(PARAM);
    else url.searchParams.set(PARAM, value);
    window.history.replaceState(window.history.state, '', url);
  };

  useEffect(() => {
    const term = normalize(query.trim());
    let visible = 0;
    document.querySelectorAll<HTMLElement>('[data-catalog-item]').forEach((item) => {
      const matchesText = !term || normalize(item.dataset.search ?? '').includes(term);
      const matchesPlatform = platform === 'all' || item.dataset[platform] === 'true';
      item.hidden = !(matchesText && matchesPlatform);
      if (!item.hidden) visible += 1;
    });
    const empty = document.querySelector<HTMLElement>('[data-catalog-empty]');
    if (empty) empty.hidden = visible > 0;
    const count = document.querySelector<HTMLElement>('[data-catalog-count]');
    if (count) count.textContent = `${visible} ${visible === 1 ? 'componente' : 'componentes'}`;
  }, [query, platform]);

  return (
    <div className="catfilter">
      <Search
        placeholder="Buscar componente"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onClear={() => setQuery('')}
      />
      <ToggleButton
        mode="combined"
        selectionType="single"
        requireSelection
        items={PLATFORMS}
        value={platform}
        onValueChange={(value) => value && choosePlatform(value)}
      />
    </div>
  );
}
