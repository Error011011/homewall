'use client'

import Link from 'next/link';
import { HiMenuAlt4 } from "react-icons/hi";
import MobileNav from './MobileNav';
import { Button } from './ui/Button';
import { useState, useCallback } from 'react';
import { navLinks } from '@/data/content';
import { IoCartOutline } from "react-icons/io5";
import { useHasHydrated } from '@/hooks/useHasHydrated';
import { useCartStore } from '@/store/store';


const Header = () => {
  const hasHydrated = useHasHydrated();
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const [menuOpen, setMenuOpen] = useState<boolean>(false)

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])


  return (
    <header className="header">
      <div className="container">
        <div className='flex justify-between items-center'>

                <div className='cursor-pointer'><Link href={'/'}>logo</Link></div>
                <nav className='hidden lg:block text-muted-foreground'>
                    <ul className='flex items-center gap-lg uppercase'>
                        {navLinks.map((link) => (
                            <li className='hover:text-mint duration-300' key={link.href}>
                                <Link href={link.href}>{link.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
                
                <div className='hidden lg:flex items-center gap-lg'>
                    <Link className='relative' href={'/cart'}>
                        <IoCartOutline className='w-8 h-8 text-background' />
                        {hasHydrated && totalItems > 0 && (
                            <span className="absolute -top-1.5 -right-4 min-w-4.5 h-4.5 px-1 flex items-center justify-center rounded-full bg-accent text-background font-mono text-[11px] font-medium leading-none">{totalItems}</span>
                        )}   
                    </Link>
                    <Button className="hidden lg:block text-[14px]" variant="primary" type='button'>
                        <a href={"/#discuss"}>Обсудить проект</a>
                    </Button>
                </div>

                <button type='button' onClick={toggleMenu} className="lg:hidden">
                    <HiMenuAlt4 className="w-10 h-10 cursor-pointer" />
                </button>

                {/* <MobileNav /> */}
                <MobileNav isOpen={menuOpen} onToggle={toggleMenu} onClose={closeMenu}/>

            </div>
      </div>
    </header>
  );
};

export default Header;
