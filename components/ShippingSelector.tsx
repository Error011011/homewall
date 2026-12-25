'use client'

import { useEffect, useState } from "react";
import type { UseFormRegister, UseFormSetValue } from "react-hook-form";
import { getShippingOptions, type ShippingOption } from "@/api/OrderService";

interface ShippingSelectorProps {
  selectedId: string;
  register: UseFormRegister<any>;
  setValue: UseFormSetValue<any>;
  errors: Record<string, any>;
}

const formatShippingPrice = (amount: number) =>
  amount === 0
    ? "Бесплатно"
    : `${new Intl.NumberFormat("ru-RU").format(amount)} ₽`;

export const ShippingSelector = ({
  selectedId,
  register,
  setValue,
  errors,
}: ShippingSelectorProps) => {
  const [options, setOptions] = useState<ShippingOption[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getShippingOptions()
      .then((list) => {
        if (!active) return;
        setOptions(list);
        if (list.length > 0 && !selectedId) {
          setValue("shipping_option_id", list[0].id);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [setValue, selectedId]);

  const selectedOption = options.find((opt) => opt.id === selectedId);
  const isPickup = selectedOption?.name.toLowerCase().includes("самовывоз");

  return (
    <>
      <div className="flex flex-col gap-md w-full">
        <span className="label">Способ доставки *</span>

        {loading ? (
          <div className="px-4 py-3 border border-border text-xs font-mono text-muted-foreground">
            Загрузка способов доставки...
          </div>
        ) : options.length === 0 ? (
          <div className="px-4 py-3 border border-border text-xs font-mono text-muted-foreground">
            Способы доставки не настроены
          </div>
        ) : (
          <div className="flex flex-col gap-md w-full">
            {options.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center justify-between gap-3 px-4 py-3 border cursor-pointer transition-colors ${
                  selectedId === opt.id
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/60"
                }`}
              >
                <span className="flex items-center gap-3 text-sm">
                  <input
                    type="radio"
                    value={opt.id}
                    {...register("shipping_option_id", {
                      required: "Выберите способ доставки",
                    })}
                    className="accent-current"
                  />
                  {opt.name}
                </span>
                {/* <span className="font-mono text-xs text-muted-foreground shrink-0">
                  {formatShippingPrice(opt.amount)}
                </span> */}
              </label>
            ))}
          </div>
        )}

        {errors.shipping_option_id && (
          <span className="text-xs text-accent">
            {errors.shipping_option_id.message}
          </span>
        )}
      </div>

      {selectedOption && !isPickup && (
        <div className="flex flex-col gap-xs w-full">
          <label className="label" htmlFor="address">
            Город и адрес доставки *
          </label>
          <input
            className="input"
            id="address"
            placeholder="г. Санкт-Петербург, ул. Примерная, д. 1"
            {...register("address", {
              validate: (val: string) =>
                isPickup || (val && val.trim().length > 0) || "Укажите адрес доставки",
            })}
          />
          {errors.address && (
            <span className="text-xs text-accent">{errors.address.message}</span>
          )}
        </div>
      )}
    </>
  );
};
