/** Links do header e do menu do celular (fonte única). */
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Temas', href: '/temas' },
  { label: 'Blog', href: '/blog' },
  { label: 'GitHub', href: 'https://github.com/zanthustecnologia/Giro-Design-System', external: true },
  { label: 'Figma', href: 'https://www.figma.com/design/uurFrMGj7AqFDHkm6RBtI7', external: true },
];

export const FEEDBACK_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSecghffIsNo6ux2Op5lgTLzJ62ZQyyNpRRg5vYmiH4F5aAjvA/viewform?usp=dialog';

/** Chave do tema no localStorage (lida também pelo script inline do Layout). */
export const THEME_KEY = 'giro-hub-theme';

/** Chave do tamanho do texto no localStorage (lida também pelo script inline do Layout). */
export const TEXT_SIZE_KEY = 'giro-hub-text-size';
