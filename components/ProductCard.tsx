import Image from "next/image"
import Link from "next/link"

type ProductCardProps = {
  handle: string;
  title: string;
  imageUrl: string | null;
  price: number | null;

}

const ProductCard = ({handle, title, imageUrl, price}: ProductCardProps) => {
  return (
    <Link href={`/holds/${handle}`} className="block">
      <article className="pb-xl relative flex flex-col items-center justify-center gap-xl">
          <div className="relative w-full aspect-square overflow-hidden">
            {imageUrl ? (
              <Image src={imageUrl} alt={title || "Product Image"} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-border text-text-secondary">
                Нет изображения
              </div>
            )}
          </div>
          <div className="flex justify-between items-center w-full">
            <h3 className="h3 uppercase line-clamp-2 min-h-[2lh]">{title}</h3>
            <span className="h3 text-accent">{price}₽</span>
          </div>
      </article>
    </Link>
  )
}

export default ProductCard