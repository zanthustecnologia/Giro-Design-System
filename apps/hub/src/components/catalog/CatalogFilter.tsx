import { Search, ToggleButton } from '@giro-ds/react';
import { useEffect, useState } from 'react';

const PLATFORMS = [
  { value: 'all', label: 'Todos' },
  { value: 'react', label: 'React' },
  { value: 'flutter', label: 'Flutter' },
];

/** Normaliza para a busca: minúsculas e sem acento. */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/**
 * Busca e filtro por plataforma do catálogo, com o Search e o ToggleButton do Giro. Os
 * componentes já estão na página (`[data-catalog-item]`); aqui só esconde os que não
 * combinam e mostra o aviso quando nenhum sobra.
 */
export default function CatalogFilter() {
  const [query, setQuery] = useState('');
  const [platform, setPlatform] = useState('all');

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
        onValueChange={(value) => value && setPlatform(value)}
      />
    </div>
  );
}
