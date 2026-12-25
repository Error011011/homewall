import { axiosOrderClient } from "./axios";
import { CartItem } from "@/store/store";

export interface ShippingOption {
  id: string;
  name: string;
  amount: number;
  currency_code: string;
}

export interface CreateOrderPayload {
  customer: {
    name: string;
    phone: string;
    email?: string;
  };
  customer_note?: string;
  files?: File[];
  items?: CartItem[];
  shipping_option_id?: string;
  shipping_address?: {
    city?: string;
    address_1?: string;
  };
}

export const getShippingOptions = async (): Promise<ShippingOption[]> => {
  const { data } = await axiosOrderClient.get("/store/custom-shipping-options");
  return data.shipping_options ?? [];
};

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

  if (payload.shipping_option_id) {
    formData.append("shipping_option_id", payload.shipping_option_id);
  }

  if (payload.shipping_address) {
    formData.append(
      "shipping_address",
      JSON.stringify(payload.shipping_address)
    );
  }

  if (payload.files && payload.files.length > 0) {
    payload.files.forEach((file) => {
      formData.append("files", file);
    });
  }

  const { data } = await axiosOrderClient.post("/store/custom-orders", formData);

  return data.order;
};
