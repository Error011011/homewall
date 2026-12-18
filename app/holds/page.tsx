import ProductCard from "@/components/ProductCard"


const Holds = () => {
  return (
    <section className="section">
        <div className="container">
          <div className="py-xl px-md flex flex-col gap-6 md:gap-8 lg:gap-10 text-center md:text-left">
            <span className="h6">Зацепы</span>
            <h1 className="h1 uppercase">Зацепы собственного производства</h1>
            <p>Полиуретан и полиэстер-смола, крепёж M10. Подходят для наших стен и для любых скалодромов — детских и взрослых.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-xl">
            <ProductCard/>
            <ProductCard/>
            <ProductCard/>
            <ProductCard/>
            <ProductCard/>
            <ProductCard/>
          </div>
        </div>
      </section>
  )
}

export default Holds