const ruNumberFormatter = new Intl.NumberFormat("ru-RU");

export const formatPrice = (
  price: number | null | undefined,
  options?: {
    currency?: string;
    fallback?: string | null;
  }
): string | null => {
  const { currency = "₽", fallback = null } = options ?? {};

  if (typeof price !== "number" || Number.isNaN(price)) {
    return fallback;
  }

  return `${ruNumberFormatter.format(price)} ${currency}`.trim();
};