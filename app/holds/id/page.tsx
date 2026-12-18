import ProjectCarousel from "@/components/ProjectCarousel";

type ProductSpec = {
    name: string;
    value: string | number;
}


export const productSpecs: ProductSpec[] = [
  {name: 'Кол-во зацеп', value: '6'},
  {name: 'Размер', value: 'M'},
  {name: 'Вес', value: '1990'},
  {name: 'Материал', value: 'Полиуретан'},
];

const ProductItem = () => {
  return (
    <section className="section">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                    <div className="mb-xl lg:mb-0">
                        <ProjectCarousel/>
                    </div>
                    <div className="flex flex-col items-center lg:items-start gap-md">
                         <div className="flex flex-col items-center xl:items-start gap-md text-center xl:text-start">
                            <h2 className="h2 uppercase">Набор зацепов для скалолазания Fit</h2>
                            <p className="font-mono text-muted-foreground uppercase">Артикул: ZSK361</p>
                            <p>Хотите разнообразия на своем скалодроме? Наши зацепы станут отличным решением! Закажите прямо сейчас и создайте идеальный скалодром своей мечты!</p>
                            
                            <div>
                              {/* amount + button */}
                            </div>

                            <span className="mb-md text-accent text-3xl">1400₽</span>

                            <dl className="flex flex-col w-full">
                              {productSpecs.map((spec) => (
                                <div key={spec.name} className="py-lg lg:py-md flex justify-between items-center border-t border-border">
                                    <dt className="font-mono uppercase text-muted-foreground text-[16px]">{spec.name}</dt>
                                    <dd className="text-[14px]">{spec.value}</dd>
                                    
                                </div>
                              ))}

                            </dl>
                        </div>
                      
                    </div>
                </div>
            </div>
        </section>
  )
}

export default ProductItem