import Link from 'next/link';
import { HiMenuAlt4 } from "react-icons/hi";
import MobileNav from './MobileNav';
import { Button } from './ui/Button';

type navLink = {
  name: string;
  href: string;
};

export const navLinks : navLink[] = [
  { name: 'Проекты', href: '/projects' },
  { name: 'Зацепы', href: '/holds' },
  { name: 'Технологии', href: '/technologies' },
  { name: 'Контакты', href: '/contacts' },
];


const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className='flex justify-between items-center'>

                <div className='cursor-pointer'><Link href={'/'}>logo</Link></div>
                <nav className='hidden lg:block'>
                    <ul className='flex items-center gap-lg uppercase'>
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link href={link.href}>{link.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                <Button className="hidden lg:block text-[14px]" variant="primary" type='button'>
                    <a href={"/#discuss"}>Обсудить проект</a>
                </Button>

                <div className="lg:hidden">
                    <HiMenuAlt4 className="w-10 h-10 cursor-pointer" />
                </div>

                {/* <MobileNav /> */}

            </div>
      </div>
    </header>
  );
};

export default Header;
