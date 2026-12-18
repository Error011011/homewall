export type navLink = {
  name: string;
  href: string;
};

export const navLinks : navLink[] = [
  { name: 'Проекты', href: '/projects' },
  { name: 'Зацепы', href: '/holds' },
  { name: 'Технологии', href: '/technologies' },
  { name: 'Контакты', href: '/contacts' },
];