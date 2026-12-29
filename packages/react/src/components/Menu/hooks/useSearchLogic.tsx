import { useMemo } from 'react';
import { normalizeText } from '../../../hooks/NormalizeText';
import { MenuItemProps } from '../Menu.types';

interface UseSearchLogicProps {
  items: MenuItemProps[];
  searchValue: string;
}

interface UseSearchLogicReturn {
  filteredItems: MenuItemProps[];
}

const matches = (item: MenuItemProps, term: string): boolean =>
  normalizeText(item.text || '').toLowerCase().includes(term) ||
  normalizeText(item.subText || '').toLowerCase().includes(term);

/**
 * Filtra mantendo a hierarquia: um item que casa com o termo fica com todos os filhos;
 * um item que não casa só fica se algum descendente casar, e leva apenas esses descendentes.
 */
const filterTree = (items: MenuItemProps[], term: string): MenuItemProps[] =>
  items.reduce<MenuItemProps[]>((result, item) => {
    if (matches(item, term)) {
      result.push(item);
      return result;
    }
    if (item.children?.length) {
      const children = filterTree(item.children, term);
      if (children.length > 0) result.push({ ...item, children });
    }
    return result;
  }, []);

export const useSearchLogic = ({
  items,
  searchValue,
}: UseSearchLogicProps): UseSearchLogicReturn => {
  const filteredItems = useMemo((): MenuItemProps[] => {
    if (!searchValue.trim()) {
      return items;
    }

    return filterTree(items, normalizeText(searchValue).toLowerCase());
  }, [items, searchValue]);

  return { filteredItems };
};
