export const DELIVERY_FEE = 30; // درهم مغربي — قابل للتعديل لاحقًا (مناطق/أوزان مختلفة)
export const FREE_DELIVERY_THRESHOLD = 500; // توصيل مجاني فوق هذا المبلغ
export const LOW_STOCK_THRESHOLD = 10;
export const CURRENCY = "MAD";
export const DEFAULT_PAGE_SIZE = 12;

export const ORDER_STATUS_LABELS_AR: Record<string, string> = {
  PENDING: "قيد الانتظار",
  CONFIRMED: "تم التأكيد",
  PROCESSING: "قيد التجهيز",
  SHIPPED: "تم الشحن",
  DELIVERED: "تم التوصيل",
  CANCELLED: "ملغى",
};
export const ORIGIN_GROUP_LABELS: Record<string, string> = {
  MOROCCAN: "تمور مغربية",
  INTERNATIONAL: "تمور دولية",
};
export const TEXTURE_LABELS: Record<string, string> = {
  SOFT: "طرية",
  SEMI_DRY: "شبه جافة",
  DRY: "جافة",
};
export const SWEETNESS_LABELS: Record<string, string> = {
  LOW: "حلاوة خفيفة",
  MEDIUM: "حلاوة متوسطة",
  HIGH: "حلاوة عالية",
};
export const PACKAGING_LABELS: Record<string, string> = {
  POUCH: "كيس",
  BOX: "علبة",
  GIFT_BOX: "علبة هدايا",
  BULK: "بالجملة",
};