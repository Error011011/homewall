import Image from "next/image"
import Link from "next/link"


const ProductCard = () => {
  return (
    <Link href={'/holds/id'} className="block">
      <article className="pb-xl relative flex flex-col items-center justify-center gap-xl">
          <div className="relative w-full aspect-square overflow-hidden">
            <Image src="/hold.png" alt="Project Image" fill={true} />
          </div>
          <div className="flex justify-between items-center w-full">
            <h3 className="h3 uppercase line-clamp-2 min-h-[2lh]">Набор зацепов для скалолазания Fit</h3>
            <span className="h3 text-accent">1440₽</span>
          </div>
      </article>
    </Link>
  )
}

export default ProductCard