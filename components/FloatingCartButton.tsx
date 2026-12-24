'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoCartOutline } from "react-icons/io5";
import { useCartStore } from "@/store/store";
import { useHasHydrated } from "@/hooks/useHasHydrated";

export const FloatingCartButton = () => {
  const pathname = usePathname();
  const hasHydrated = useHasHydrated();
  const totalItems = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  // Не рендерим до гидратации, если корзина пуста или пользователь уже в корзине
  if (!hasHydrated || totalItems === 0 || pathname === "/cart") {
    return null;
  }

  return (
    <Link
      href="/cart"
      aria-label={`Перейти в корзину, товаров: ${totalItems}`}
      className="fixed bottom-5 right-5 z-50 lg:hidden flex items-center justify-center w-14 h-14 rounded-full bg-accent text-background shadow-lg hover:bg-accent-hover transition-colors"
    >
      <IoCartOutline className="w-7 h-7" />

      <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-foreground text-background font-mono text-xs font-medium leading-none">
        {totalItems}
      </span>
    </Link>
  );
};
