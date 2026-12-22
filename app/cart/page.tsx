'use client'

import { useState, useEffect } from "react";
import { useHasHydrated } from "@/hooks/useHasHydrated";
import { useCartStore } from "@/store/store";
import Loader from "@/components/Loader";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import OrderForm from "@/components/OrderForm";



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
                <h2 className="h2 uppercase">Корзина пуста</h2>
                <p className="text-muted-foreground">
                Добавьте зацепыиз каталога, чтобы оформить заявку.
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
                                <th className="pb-3 font-normal">Кол-во</th>
                                <th className="pb-3 font-normal">Сумма</th>
                                <th className="pb-3 font-normal"></th>
                            </tr>
                        </thead>
                    </table>
                </div>
                <div>
                    <OrderForm/>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Cart