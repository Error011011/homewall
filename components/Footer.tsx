import Link from 'next/link';
import { navLinks } from './Header';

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
    <footer>
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 lg:gap-0">
          <div className="flex flex-col items-center gap-7 text-center">
            logo
            <p>lorem ipsum dolor sit amet</p>
          </div>
          <div className="flex flex-col items-center gap-9 text-center">
             <h6 className="h6">Навигация</h6>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-center gap-9 text-center">
            <h6 className="h6">Контакты</h6>
            <ul className="flex flex-col gap-3">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
