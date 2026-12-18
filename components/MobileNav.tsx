'use client'

import { useEffect } from "react"
import { IoIosClose } from "react-icons/io";
import Link from "next/link";
import { navLinks } from "@/data/content";
import type { navLink } from "@/data/content";



type MobileMenuProps = {
    isOpen: boolean
    onToggle: () => void
    onClose: () => void

}

const MobileNav = ({isOpen, onToggle, onClose}: MobileMenuProps) => {

    useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
    }, [isOpen])

    // Закрытие по Escape
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose()
        }
        if (isOpen) window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [isOpen, onClose])


  return (
    <>
        <aside className={`fixed inset-0 py-5 px-3 flex flex-col justify-between gap-10 transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} z-50 w-full h-full bg-background overscroll-contain text-foreground`} role="dialog" aria-modal='true' aria-label="Mobile navigation">

            <div className="flex justify-between items-center">
                <span>Menu</span>
                <IoIosClose onClick={onToggle} className="w-10 h-10"/>
            </div>

            <nav className="flex flex-col items-center gap-10 uppercase">
                {navLinks.map((link: navLink ) => {
                    return <Link key={link.name} onClick={onClose} href={link.href}>{link.name}</Link>
                })}
            </nav>
            
            <div> </div>

            
        </aside>
    </>
  )
}

export default MobileNav