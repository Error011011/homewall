'use client'

import { getAllProducts } from "@/api/ProductService";
import ProductCard from "@/components/ProductCard"
import { useQuery } from "@tanstack/react-query";
import Loader from "@/components/Loader";
import { TextReveal } from "@/components/animation/TextReveal";


const Holds = () => {

  const {data, isLoading, error, isError} = useQuery({
      queryKey: ['products'],
      queryFn: getAllProducts,
    })

     if(isLoading) return <Loader/>

  if(isError) {
    return <section className="secion">
      <div className="container">
        <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
          <span className="h6">Наши проекты</span>    
            <h1 className="h1 uppercase">Зацепы собственного производства</h1>
            <p>Полиуретан и полиэстер-смола, крепёж M10. Подходят для наших стен и для любых скалодромов — детских и взрослых.</p>
 
        </div>

        <div className="px-xl flex justify-center items-center text-center">
          <p className="uppercase">Ошибка загрузки товаров: ${error?.message}</p>
        </div>

      </div>
    </section>
  }


  return (
    <section className="section">
        <div className="container">
          <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Зацепы</span>
            <h1 className="h1 uppercase">Зацепы собственного производства</h1>
            <p>Полиуретан и полиэстер-смола, крепёж M10. Подходят для наших стен и для любых скалодромов — детских и взрослых.</p>
          </div>

          {
            !data || data.length === 0 ? (

              <div className="py-xl text-center">
                <h3 className="h3 uppercase">Проекты скоро появятся...</h3>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
                {data.map((product) => (
                    <ProductCard key={product.handle} handle={product.handle} title={product.title} imageUrl={product.imageUrl} price={product.price} />
                  ))}
              </div>
            )
          }
        </div>
      </section>
  )
}

export default Holds