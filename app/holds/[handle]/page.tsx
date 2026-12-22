import Loader from "@/components/Loader";
import { Suspense } from "react";
import ProductItem from "./ProductItem";


interface PageProps {
    params: Promise<{handle:string}>
}
const ProductLoader = async ({ params }: PageProps) => {
  const { handle } = await params;
  return <ProductItem handle={handle} />;
}

const ProductPage = async ({params}: PageProps) => {
    return (
    <Suspense fallback={<Loader />}>
      <ProductLoader params={params} />
    </Suspense>
    )

}

export default ProductPage