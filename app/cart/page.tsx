'use client'

import { useState, useEffect } from "react";
import { useHasHydrated } from "@/hooks/useHasHydrated";
import { useCartStore } from "@/store/store";
import Loader from "@/components/Loader";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import OrderForm from "@/components/OrderForm";
import type { CartItem } from "@/store/store";



const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("ru-RU").format(price)} ₽`;

const CartQuantityInput = ({
  quantity,
  onUpdate,
}: {
  quantity: number;
  onUpdate: (newQty: number) => void;
}) => {
  const [inputValue, setInputValue] = useState<string>(String(quantity));

  useEffect(() => {
    setInputValue(String(quantity));
  }, [quantity]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, "");
    setInputValue(raw);
  };

  const handleBlur = () => {
    const parsed = parseInt(inputValue, 10);
    if (!parsed || parsed < 1) {
      setInputValue("1");
      onUpdate(1);
    } else {
      setInputValue(String(parsed));
      onUpdate(parsed);
    }
  };

  return (
    <div className="flex items-center border border-border h-[38px]">
      <button
        type="button"
        onClick={() => onUpdate(quantity - 1)}
        disabled={quantity <= 1}
        className="px-3 h-full text-base hover:text-accent disabled:opacity-40 transition-colors"
        aria-label="Уменьшить количество"
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        value={inputValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className="w-11 text-center bg-transparent text-sm focus:outline-none"
      />
      <button
        type="button"
        onClick={() => onUpdate(quantity + 1)}
        className="px-3 h-full text-base hover:text-accent transition-colors"
        aria-label="Увеличить количество"
      >
        +
      </button>
    </div>
  );
};


const Cart = () => {
    const hasHydrated = useHasHydrated();
    const items = useCartStore((state) => state.items);
    const updateQuantity = useCartStore((state) => state.updateQuantity);
    const removeItem = useCartStore((state) => state.removeItem);
    const clearCart = useCartStore((state) => state.clearCart);
    const totalPrice = useCartStore((state) => state.getTotalPrice());

     if (!hasHydrated) {
        return <Loader />;
    }

    if (items.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="flex flex-col items-center justify-center text-center gap-md py-xl">
            <div className="mb-sm">
                <h2 className="mb-md h2 uppercase">Корзина пуста</h2>
                <p className="text-muted-foreground">
                Добавьте зацепы из каталога, чтобы оформить заявку.
                </p>
            </div>
            <Button type="button" variant="primary">
              <Link href="/holds">Перейти в каталог</Link>
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
        <div className="container">
            <h1 className="mb-xl h1 uppercase">Корзина</h1>

            <div className="grid grid-cols-1 xl:grid-cols-2 items-center xl:items-start gap-xl">
                <div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border font-mono uppercase text-muted-foreground">
                                <th className="pb-3 font-normal">Фото</th>
                                <th className="pb-3 font-normal">Товар</th>

                                <th className="pb-3 font-normal">Сумма</th>
                                <th className="pb-3 font-normal"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {items.map((item: CartItem) => (
                            <tr key={item.variantId} className="group">
                              {/* Колонка 1: Изображение */}
                              <td className="py-md pr-3 align-middle">
                                <Link href={`/holds/${item.handle}`} className="block w-14 h-14">
                                  {item.imageUrl ? (
                                    <img
                                      src={item.imageUrl}
                                      alt={item.title}
                                      className="w-14 h-14 object-cover border border-border"
                                    />
                                  ) : (
                                    <div className="w-14 h-14 border border-border flex items-center justify-center text-[10px] text-muted-foreground">
                                      Нет фото
                                    </div>
                                  )}
                                </Link>
                              </td>

                              {/* Колонка 2: Название + Цвет/Размер */}
                              <td className="py-md pr-3 align-top">
                                <div className="flex flex-col items-start gap-2 min-w-0">
                                  <div className="flex flex-col gap-1">
                                    <Link
                                      href={`/holds/${item.handle}`}
                                      className="text-sm uppercase font-medium hover:text-accent transition-colors line-clamp-2"
                                    >
                                      {item.title}
                                    </Link>
                                    <div className="flex flex-wrap gap-x-2 font-mono text-[11px] text-muted-foreground uppercase">
                                      {item.color && <span>Цвет: {item.color}</span>}
                                      {item.size && <span>Размер: {item.size}</span>}
                                    </div>
                                  </div>

                                  <CartQuantityInput
                                    quantity={item.quantity}
                                    onUpdate={(newQty) => updateQuantity(item.variantId, newQty)}
                                  />
                                </div>
                              </td>


                              {/* Колонка 4: Стоимость позиции */}
                              <td className="py-md pl-2 text-right text-sm text-accent whitespace-nowrap align-middle">
                                {formatPrice(item.price * item.quantity)}
                              </td>

                              {/* Колонка 5: Удаление */}
                              <td className="py-md pl-3 text-right align-middle">
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.variantId)}
                                  className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors p-1 cursor-pointer"
                                  aria-label="Удалить товар"
                                  title="Удалить"
                                >
                                  ✕
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                    </table>
                    <div className="mb-lg flex justify-between items-center border-t border-border pt-md mt-sm">
                      <span className="font-mono uppercase text-muted-foreground">
                        Итого:
                      </span>
                      <span className="text-2xl text-accent font-medium">
                        {formatPrice(totalPrice)}
                      </span>
                    </div>
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={clearCart}
                        className="text-xs"
                      >
                        Очистить корзину
                      </Button>
                    </div>

                </div>
                <div className="flex justify-center items-center">
                    <OrderForm/>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Cart