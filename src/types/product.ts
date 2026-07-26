export interface ProductVariant {
  id: string;
  label: string;
  swatch: string;
  stock: number;
  image: string;
}

export interface Product {
  id: string;
  category: "cameras" | "plan" | "sensors" | "accessories";
  step: number;
  title: string;
  description: string;
  image: string;
  badge?: string;
  compareAtPrice?: number;
  price: number;
  stock?: number; // only present for products with no variants
  variants?: ProductVariant[]; // each variant tracks its own stock
}

export interface StepProps {
  items: Product[];
  num: number;
  icon: string;
  category: string;
  isOpen: boolean;
  onToggle: () => void; // arrow/header click — toggles this step
  onNext: () => void; // Next button click — advances forward
  isLast: boolean; // so Step knows whether to render "Next" or "All done"
}
export interface CartLine {
  productId: string;
  variantId: string; // "default" for products with no real variants
  quantity: number;
}

export type Cart = CartLine[];
