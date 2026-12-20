import { axiosClient } from "./axios";

export interface ProjectImage {
  id: string;
  url: string;
}

export interface ProjectAttachment {
  key: string;
  value: string | number;
  [key: string]: unknown;
}

export interface ProjectListItem {
  handle: string;
  title: string;
  year?: string | number | null;
  imageUrl?: string | null;
}

export interface ProjectData {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  images: ProjectImage[];
  year: string | number | null;
  material: string | null;
  attachments: ProjectAttachment[];
  price: number | null;
}

interface MedusaRawProduct {
  id: string;
  title: string;
  handle: string;
  description?: string | null;
  material?: string | null;
  images?: ProjectImage[];
  variants?: {
    calculated_price?: {
      calculated_amount?: number;
    };
  }[];
  metadata?: {
    year?: string | number;
    material?: string;
    attachments?: ProjectAttachment[] | string;
    [key: string]: unknown;
  } | null;
}

interface MedusaCategoriesResponse {
  product_categories: {
    id: string;
    handle: string;
    name: string;
  }[];
}

interface MedusaProjectsResponse {
  products: MedusaRawProduct[];
}

export const getAllProjects = async (): Promise<ProjectListItem[]> => {
  const categoryResponse = await axiosClient.get<MedusaCategoriesResponse>(
    "/store/product-categories",
    {
      params: { handle: "projects", fields: "id" },
    }
  );

  const categoryId = categoryResponse.data.product_categories?.[0]?.id;

  if (!categoryId) {
    return [];
  }

  const { data } = await axiosClient.get<MedusaProjectsResponse>(
    "/store/products",
    {
      params: {
        "category_id[]": categoryId,
        fields: "handle,title,metadata,*images",
      },
    }
  );

  return (data.products || []).map((product) => ({
    handle: product.handle,
    title: product.title,
    year: product.metadata?.year ?? null,
    imageUrl: product.images?.[0]?.url ?? null,
  }));
};

export const getOneProject = async (
  handle: string
): Promise<ProjectData | null> => {
  const { data } = await axiosClient.get<MedusaProjectsResponse>(
    "/store/products",
    {
      params: {
        handle,
        limit: 1,
        region_id: process.env.NEXT_PUBLIC_DEFAULT_REGION_ID,
        fields:
          "id,title,handle,description,material,metadata,*images,*variants.calculated_price",
      },
    }
  );

  const product = data.products?.[0];

  if (!product) {
    return null;
  }

  const firstVariant = product.variants?.[0];
  const calcPrice = firstVariant?.calculated_price;

  let parsedAttachments: ProjectAttachment[] = [];
  const rawAttachments = product.metadata?.attachments;

  if (Array.isArray(rawAttachments)) {
    parsedAttachments = rawAttachments;
  } else if (typeof rawAttachments === "string") {
    try {
      const parsed = JSON.parse(rawAttachments);
      if (Array.isArray(parsed)) parsedAttachments = parsed;
    } catch {
      parsedAttachments = [];
    }
  }

 const projectData: ProjectData = {
    id: product.id,
    title: product.title,
    handle: product.handle,
    description: product.description ?? null,
    images: product.images ?? [],
    year: product.metadata?.year ?? null,
    material: product.material ?? product.metadata?.material ?? null,
    attachments: parsedAttachments,
    price:
      typeof calcPrice?.calculated_amount === "number"
        ? calcPrice.calculated_amount
        : null,
  };

  console.log(projectData)

  return projectData;
};
