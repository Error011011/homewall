import { axiosClient } from "./axios";

export interface ProductImage {
  id: string;
  url: string;
}

export interface ProductColorOption {
  id: string;
  value: string;
}

export interface ProductVariantInfo {
  id: string;
  title: string;
  options: Record<string, string>;
}

export interface ProductSpec {
  name: string;
  value: string | number;
}

export interface ProductListItem {
  id: string;
  handle: string;
  title: string;
  imageUrl: string | null;
  price: number | null;
}

export interface ProductData {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  images: ProductImage[];
  weight: number | null;
  size: string | null;
  material: string | null;
  amount: string | number | null;
  specs: ProductSpec[];
  colors: ProductColorOption[];
  price: number | null;
  variants: ProductVariantInfo[];
}

interface MedusaProductOptionValue {
  id: string;
  value: string;
  option_id?: string;
}

interface MedusaProductOption {
  id: string;
  title: string;
  values?: MedusaProductOptionValue[];
}

interface MedusaVariantOptionValue {
  id: string;
  value: string;
  option_id?: string;
  option?: {
    id: string;
    title: string;
  };
}

interface MedusaRawVariant {
  id: string;
  title: string;
  weight?: number | null;
  calculated_price?: {
    calculated_amount?: number;
  };
  options?: MedusaVariantOptionValue[];
}

interface MedusaRawProduct {
  id: string;
  title: string;
  handle: string;
  description?: string | null;
  weight?: number | null;
  material?: string | null;
  metadata?: {
    amount?: string | number;
    material?: string;
    [key: string]: unknown;
  } | null;
  images?: ProductImage[];
  options?: MedusaProductOption[];
  variants?: MedusaRawVariant[];
}

interface MedusaCategoriesResponse {
  product_categories: {
    id: string;
    handle: string;
    name: string;
  }[];
}

interface MedusaProductsResponse {
  products: MedusaRawProduct[];
}

const COLOR_OPTION_TITLE = "Цвет";
const SIZE_OPTION_TITLE = "Размер";

export const getAllProducts = async (): Promise<ProductListItem[]> => {
  const categoryResponse = await axiosClient.get<MedusaCategoriesResponse>(
    "/store/product-categories",
    {
      params: { handle: "holds", fields: "id" },
    }
  );

  const categoryId = categoryResponse.data.product_categories?.[0]?.id;

  if (!categoryId) {
    return [];
  }

  const { data } = await axiosClient.get<MedusaProductsResponse>(
    "/store/products",
    {
      params: {
        "category_id[]": categoryId,
        region_id: process.env.NEXT_PUBLIC_DEFAULT_REGION_ID,
        fields: "id,handle,title,*images,*variants.calculated_price",
      },
    }
  );

  return (data.products || []).map((product) => {
    const calcPrice = product.variants?.[0]?.calculated_price;

    return {
      id: product.id,
      handle: product.handle,
      title: product.title,
      imageUrl: product.images?.[0]?.url ?? null,
      price:
        typeof calcPrice?.calculated_amount === "number"
          ? calcPrice.calculated_amount
          : null,
    };
  });
};

export const getOneProduct = async (
  handle: string
): Promise<ProductData | null> => {
  const { data } = await axiosClient.get<MedusaProductsResponse>(
    "/store/products",
    {
      params: {
        handle,
        limit: 1,
        region_id: process.env.NEXT_PUBLIC_DEFAULT_REGION_ID,
        fields:
          "id,title,handle,description,weight,material,metadata,*images,*options,*options.values,*variants,*variants.calculated_price,*variants.options,*variants.options.option",
      },
    }
  );

  const product = data.products?.[0];

  if (!product) {
    return null;
  }

  const firstVariant = product.variants?.[0];
  const calcPrice = firstVariant?.calculated_price;

  // 1. Список значений для опции "Цвет"
  const colorOption = product.options?.find(
    (opt) => opt.title.trim() === COLOR_OPTION_TITLE
  );
  const colors: ProductColorOption[] = (colorOption?.values || []).map((val) => ({
    id: val.id,
    value: val.value,
  }));

  // 2. Значение опции "Размер"
  const sizeFromVariant = firstVariant?.options?.find(
    (optVal) => optVal.option?.title.trim() === SIZE_OPTION_TITLE
  )?.value;

  const sizeFromProductOptions = product.options?.find(
    (opt) => opt.title.trim() === SIZE_OPTION_TITLE
  )?.values?.[0]?.value;

  // 3. Собираем поля характеристик
  const weight = product.weight ?? firstVariant?.weight ?? null;
  const size = sizeFromVariant ?? sizeFromProductOptions ?? null;
  const material = product.material ?? product.metadata?.material ?? null;
  const rawAmount = product.metadata?.amount;
  const amount =
    typeof rawAmount === "string" || typeof rawAmount === "number"
      ? rawAmount
      : null;

  // 4. Формируем готовый массив характеристик для компонента
  const specs: ProductSpec[] = [];

  if (amount !== null && amount !== "") {
    specs.push({ name: "Кол-во зацеп", value: amount });
  }
  if (size) {
    specs.push({ name: "Размер", value: size });
  }
  if (weight !== null) {
    specs.push({ name: "Вес", value: weight }); // при необходимости можно сделать `${weight} г`
  }
  if (material) {
    specs.push({ name: "Материал", value: material });
  }

  // 5. Варианты с нормализованными ключами опций
  const variants: ProductVariantInfo[] = (product.variants || []).map((v) => {
    const optionsMap: Record<string, string> = {};
    (v.options || []).forEach((optVal) => {
      if (optVal.option?.title) {
        optionsMap[optVal.option.title.trim()] = optVal.value;
      }
    });

    return {
      id: v.id,
      title: v.title,
      options: optionsMap,
    };
  });

  return {
    id: product.id,
    title: product.title,
    handle: product.handle,
    description: product.description ?? null,
    images: product.images ?? [],
    weight,
    size,
    material,
    amount,
    specs,
    colors,
    price:
      typeof calcPrice?.calculated_amount === "number"
        ? calcPrice.calculated_amount
        : null,
    variants,
  };
};
