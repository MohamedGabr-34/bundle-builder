import React from "react";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

export const ReviewItemCard = ({
  item,
  variantId,
}: {
  item: Product;
  variantId: string;
}) => {
  const { getQuantity, setQuantity } = useCart();

  const quantity = getQuantity(item.id, variantId);
  const hasDiscount = item.compareAtPrice != null;

  const variant = item.variants?.find((v) => v.id === variantId);
  const image = variant ? variant.image : item.image;

  const stock = variant ? variant.stock : (item.stock ?? 0);

  return (
    <div className="flex items-center gap-3 py-2">
      <img
        src={image}
        alt={item.title}
        className="h-[41px] w-[41px] rounded-lg object-cover shrink-0"
      />

      {item.id === "wyze-cam-unlimited" ? (
        <p className="text-review-line-title text-[20px] flex-1 text-[#0B0D10] truncate">
          Cam <span className="text-[#4E2FD2] text-[20px]">Unlimited</span>
        </p>
      ) : (
        <p className="text-review-line-title flex-1 text-[#0B0D10] truncate">
          {item.title}
        </p>
      )}

      {item.category !== "plan" ? (
        <div className="flex items-center gap-2 shrink-0">
          <button
            disabled={quantity <= 0}
            onClick={() =>
              setQuantity(item.id, variantId, Math.max(0, quantity - 1))
            }
            className="h-[20px] w-[20px] rounded-md border border-gray-300 text-[#525963] bg-[#F0F4F7]
                flex items-center justify-center
                 disabled:border-[#E6EBF0]  disabled:text-[#CED6DE] disabled:cursor-not-allowed disabled:bg-white"
          >
            -
          </button>
          <span className="text-review-line-qty text-[#0B0D10] w-4 text-center">
            {quantity}
          </span>
          <button
            disabled={quantity >= stock}
            onClick={() =>
              setQuantity(item.id, variantId, Math.min(stock, quantity + 1))
            }
            className="h-[20px] w-[20px] rounded-md border border-gray-300 text-[#525963] bg-[#F0F4F7]
                flex items-center justify-center
                 disabled:border-[#E6EBF0]  disabled:text-[#CED6DE] disabled:cursor-not-allowed disabled:bg-white"
          >
            +
          </button>
        </div>
      ) : (
        ""
      )}

      <div className="flex items-baseline gap-1 shrink-0 flex-col xl:flex-row">
        {hasDiscount && (
          <span className="text-review-line-price line-through text-[#6F7882]">
            $
            {quantity !== 0
              ? (item.compareAtPrice! * quantity).toFixed(2)
              : item.compareAtPrice!.toFixed(2)}
          </span>
        )}
        {item.price === 0 ? (
          <span className="text-review-line-price text-[#4E2FD2]">FREE</span>
        ) : (
          <span className="text-review-line-price text-[#4E2FD2]">
            $
            {quantity !== 0
              ? (item.price * quantity).toFixed(2)
              : item.price.toFixed(2)}
          </span>
        )}
      </div>
    </div>
  );
};
