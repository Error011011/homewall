import Link from 'next/link';
import { navLinks } from '@/data/content';

export type contactLink = {
  name: string;
  href: string;
};


export const contactLinks : contactLink[] = [
  { name: 'hello@thewall.studio', href: 'mailto:hello@thewall.studio' },
  { name: '+00 000 000', href: 'tel:+000000000' },
];

const Footer = () => {
  return (
    <footer className='footer'>
      <div className="container">
        <div className="mb-xl flex flex-col md:flex-row justify-between items-center md:items-start gap-10 lg:gap-0 text-muted-foreground">
          <div className="flex flex-col items-center gap-7 text-center">
            logo
            <p>lorem ipsum dolor sit amet</p>
          </div>
          <div className="flex flex-col items-center gap-9 text-center">
             <h6 className="h6">Навигация</h6>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li className='hover:text-accent duration-300' key={link.href}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center gap-9 text-center">
            <h6 className="h6">Контакты</h6>
            <ul className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <li className='hover:text-accent duration-300' key={link.href}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className='py-lg flex justify-between items-center font-mono text-muted-foreground uppercase border-t border-muted-foreground'>
            <p>© 2026 домашнийскалодром.рф</p>
            <p>Проектирование · монтаж · обслуживание</p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
