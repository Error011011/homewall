import { axiosOrderClient } from "./axios";
import { CartItem } from "@/store/store";

export interface CreateOrderPayload {
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  customer_note?: string;
  files?: File[];
  items?: CartItem[];
}

export const createOrder = async (payload: CreateOrderPayload) => {
  const formData = new FormData();

  formData.append(
    "region_id",
    process.env.NEXT_PUBLIC_DEFAULT_REGION_ID || ""
  );
  formData.append("customer", JSON.stringify(payload.customer));
  formData.append("comment", payload.customer_note || "");

  const formattedItems = (payload.items ?? []).map((item) => ({
    variant_id: item.variantId,
    quantity: item.quantity,
    title: item.title,
  }));
  formData.append("items", JSON.stringify(formattedItems));

  if (payload.files && payload.files.length > 0) {
    payload.files.forEach((file) => {
      formData.append("files", file);
    });
  }

  const { data } = await axiosOrderClient.post("/store/custom-orders", formData);

  return data.order;
};
