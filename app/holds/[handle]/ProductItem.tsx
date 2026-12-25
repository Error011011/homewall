'use client'

import ProjectCarousel from "@/components/ProjectCarousel"
import { useQuery } from "@tanstack/react-query";
import { getOneProduct } from "@/api/ProductService";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Loader from "@/components/Loader";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/store";
import { formatPrice } from "@/utils/priceHelper";
import BackButton from "@/components/BackButton";
import { toast } from "sonner";
import { PageTransition } from "@/components/animation/PageTransition";

const ProductItem = ({handle}:{handle: string}) => {
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const addItem = useCartStore((state) => state.addItem)

  const { data: product, isLoading, isError, error } = useQuery({
      queryKey: ["product", handle],
      queryFn: () => getOneProduct(handle),
      enabled: !!handle,
      });

      console.log(product);

       useEffect(() => {
        if (product?.colors && product.colors.length > 0 && !selectedColor) {
          setSelectedColor(product.colors[0].value);
        }
      }, [product, selectedColor]);

      if(isLoading) return <Loader/>

      if(isError) {
        return (
          <PageTransition>
            <section className="section">
              <div className="container">
                <div className="flex justify-center items-center text-center">
                  <p className="uppercase">Ошибка загрузки продукта: ${error?.message}</p>
                </div>

              </div>
            </section>
          </PageTransition>
        )
      }

      if (!product) {
      return (
        <PageTransition>
          <section className="section">
              <div className="container">
                  <div className="flex flex-col justify-center items-center gap-md text-center">
                  <p className="uppercase">Продукт не найден</p>
                  <Button type="button" variant="primary" className=""><Link href={'/holds'}>Вернуться в каталог</Link></Button>
                  </div>
              </div>
          </section>
        </PageTransition>
      );
      }

      

      const selectedVariant =
        product.colors.length > 0
          ? product.variants.find((v) => v.options["Цвет"] === selectedColor)
          : product.variants[0];


      const handleQuantityChange = (newQty: number) => {
        if (newQty < 1) return;
        setQuantity(newQty);
      };

      const handleAddToCart = () => {
        if (!selectedVariant || product.price === null) return;

        addItem({
          productId: product.id,
          variantId: selectedVariant.id,
          handle: product.handle,
          title: product.title,
          color: selectedColor || undefined,
          size: product.size,
          price: product.price,
          quantity,
          imageUrl: product.images[0]?.url ?? null,
        });

        setQuantity(1);
        toast.success("Товар добавлен в корзину");
      }
    
  return (
    <PageTransition>
      <section className="relative section">
              <div className="container">
                  <BackButton/>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                      <div className="mb-xl lg:mb-0">
                          <ProjectCarousel images={product.images}/>
                      </div>
                      <div className="flex flex-col items-center lg:items-start gap-md">
                          <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
                              <h2 className="h2 uppercase">{product.title}</h2>
                              {/* <p className="font-mono text-muted-foreground uppercase">Артикул: ZSK361</p> */}
                              <p>{product.description}</p>
                              
                              {product.colors.length > 0 && (
                                  <div className="flex flex-col gap-md text-start">
                                    <label
                                      htmlFor="color-select"
                                      className="font-mono uppercase text-muted-foreground text-sm"
                                    >
                                      Цвет
                                    </label>
                                    <select
                                      id="color-select"
                                      value={selectedColor}
                                      onChange={(e) => setSelectedColor(e.target.value)}
                                      className="w-full px-4 py-3 bg-transparent border border-border text-sm uppercase focus:outline-none focus:border-accent"
                                    >
                                      {product.colors.map((color) => (
                                        <option
                                          key={color.id}
                                          value={color.value}
                                          className="bg-background text-foreground"
                                        >
                                          {color.value}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                )}
                              
                              <div className="mb-xl flex flex-col lg:flex-row items-center lg:items-end gap-xl ">

                                <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-md">
                                  <div className="flex flex-col gap-2 text-start">
                                    <label
                                      htmlFor="quantity-input"
                                      className="font-mono uppercase text-muted-foreground text-sm"
                                    >
                                      Количество
                                    </label>
                                    <div className="flex items-center border border-border h-[48px]">
                                      <button
                                        type="button"
                                        onClick={() => handleQuantityChange(quantity - 1)}
                                        disabled={quantity <= 1}
                                        className="px-4 h-full text-lg hover:text-accent disabled:opacity-40 transition-colors"
                                        aria-label="Уменьшить количество"
                                      >
                                        −
                                      </button>
                                      <input
                                        id="quantity-input"
                                        type="number"
                                        min={1}
                                        value={quantity}
                                        onChange={(e) =>
                                          handleQuantityChange(Number(e.target.value) || 1)
                                        }
                                        className="w-14 text-center bg-transparent text-sm focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                      />
                                      <button
                                        type="button"
                                        onClick={() => handleQuantityChange(quantity + 1)}
                                        className="px-4 h-full text-lg hover:text-accent transition-colors"
                                        aria-label="Увеличить количество"
                                      >
                                        +
                                      </button>
                                    </div>
                                  </div>
                                </div>

                                <Button onClick={handleAddToCart} type="button" variant="primary" className="lg:text-[14px]">Добавить в корзину</Button>

                              </div>

                              <span className="mb-md text-accent text-3xl">{formatPrice(product.price)}</span>

                            {product?.specs && product.specs.length > 0 && (
                                <dl className="flex flex-col w-full">
                                  {product.specs.map((spec) => (
                                    <div
                                      key={spec.name}
                                      className="py-lg lg:py-md flex justify-between items-center border-t border-border"
                                    >
                                      <dt className="font-mono uppercase text-muted-foreground text-[16px]">
                                        {spec.name}
                                      </dt>
                                      <dd className="text-[14px]">
                                        {spec.name === "Вес" ? `${spec.value} г` : spec.value}
                                      </dd>
                                    </div>
                                  ))}
                                </dl>
                              )}

                          </div>
                        
                      </div>
                  </div>
              </div>
      </section>
    </PageTransition>
  )
}

export default ProductItem