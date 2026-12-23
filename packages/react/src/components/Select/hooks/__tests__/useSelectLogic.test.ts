import { renderHook } from '@testing-library/react';
import { describe, it, expect } from 'vitest';

import { useSelectLogic } from '../useSelectLogic';

describe('useSelectLogic', () => {
  describe('busca local', () => {
    const items = [
      { value: 'inventario', text: 'Inventário' },
      { value: 'acao', text: 'Ação', subTitle: 'Campanha de promoção' },
      { value: 'produtos', text: 'Produtos' },
    ];

    const filter = (term: string) => {
      const { result } = renderHook(() => useSelectLogic({ search: true }));
      return result.current.utils.getFilteredItems(items, term).map((item) => item.value);
    };

    it('encontra item acentuado digitando sem acento', () => {
      expect(filter('inventario')).toEqual(['inventario']);
    });

    it('encontra item acentuado digitando com acento', () => {
      expect(filter('Inventário')).toEqual(['inventario']);
    });

    it('ignora acentos também no subtítulo', () => {
      expect(filter('promocao')).toEqual(['acao']);
    });
  });
});
