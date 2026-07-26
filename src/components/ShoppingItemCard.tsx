import React from "react";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

export const ShoppingItemCard = ({ item }: { item: Product }) => {
  const { cart, getQuantity, setQuantity, activeVariants, setActiveVariant } =
    useCart();

  const isSelected = cart.some(
    (line) => line.productId === item.id && line.quantity > 0,
  );

  const isSubscribed = getQuantity(item.id, "default") > 0;

  const hasVariants = item.variants != null && item.variants.length > 0;
  const activeVariantId = hasVariants
    ? (activeVariants[item.id] ??
      item.variants!.find((v) => v.id === "white")?.id ??
      item.variants![0].id)
    : "default";
  const activeVariant = hasVariants
    ? item.variants!.find((v) => v.id === activeVariantId)
    : undefined;
  const stock = hasVariants ? activeVariant!.stock : (item.stock ?? 0);

  const quantity = getQuantity(item.id, activeVariantId);
  const hasDiscount = item.compareAtPrice != null;

  if (item.category === "plan") {
    return (
      <div
        className={`flex gap-4 rounded-2xl border bg-white p-4 lg:flex-col relative ${
          isSelected ? "border-[#4E2FD2] border-2" : "border-gray-200"
        }`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-24 w-full rounded-xl object-cover"
        />
        <h2 className="text-shopping-title text-gray-900">{item.title}</h2>
        <p className="text-description text-gray-500">{item.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-price text-gray-900">
            ${item.price.toFixed(2)}/mo
          </span>
          <button
            onClick={() =>
              setQuantity(item.id, "default", isSubscribed ? 0 : 1)
            }
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              isSubscribed
                ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                : "bg-[#4E2FD2] text-white hover:bg-[#3d24a8]"
            }`}
          >
            {isSubscribed ? "Unsubscribe" : "Subscribe"}
          </button>
        </div>
      </div>
    );
  } else
    return (
      <div
        className={`flex gap-4 rounded-2xl border bg-white p-2 xl:flex-col items-center relative
          w-full sm:w-[320px] sm:h-[261px] md:w-full
         xl:w-[224px] xl:h-fit
          ${isSelected ? "border-[#4E2FD2] border-2" : "border-gray-200"}`}
      >
        {/*  left side*/}
        <div className="flex gap-4 bg-white lg:flex-col items-center">
          {hasDiscount && (
            <span className="absolute top-1 left-2 z-10 rounded-full bg-[#4E2FD2] px-2 py-0.5 text-[12px] font-semibold text-white w-[65px] h-[19px]">
              {item.badge}
            </span>
          )}

          {/* image side  */}
          <div className="shrink-0 h-24 w-24 xl:h-[7.5rem] xl:w-[7.5rem]">
            <img
              src={activeVariant ? activeVariant.image : item.image}
              alt={item.title}
              className="h-full w-full rounded-xl object-cover"
            />
          </div>
        </div>
        {/* right side*/}
        <div className="flex flex-col gap-1 min-w-0 xl:w-full">
          <h2 className="text-shopping-title text-gray-900 break-words">
            {item.title}
          </h2>
          <p className="text-description text-[#1F1F1FBF] break-words">
            {item.description}
          </p>
          <a href="#" className="text-sm font-medium text-blue-600 underline">
            Learn more
          </a>
          {/** variants */}
          {hasVariants && (
            <div className="flex gap-1 mt-1 flex-wrap xl:flex-nowrap">
              {item.variants!.map((variant) => {
                const isVariantActive = variant.id === activeVariantId;
                return (
                  <div
                    key={variant.id}
                    onClick={() => setActiveVariant(item.id, variant.id)}
                    className={`flex items-center rounded-lg border cursor-pointer
                      w-[65px] h-[26px]
                      ${
                        isVariantActive
                          ? "border-[#4E2FD2] bg-[#4E2FD2]/5"
                          : "border-gray-300 bg-white"
                      }`}
                  >
                    <img
                      src={variant.image}
                      alt={variant.label}
                      className="h-8 w-8 md:h-4 md:w-4 rounded-md object-cover"
                    />
                    <p
                      className={`text-variant ${isVariantActive ? "text-[#4E2FD2]" : "text-gray-700"}`}
                    >
                      {variant.label}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
          <div className="mt-auto flex justify-between pt-2 lg:flex-row flex-col lg:items-center">
            {/** stepper */}
            <div className="flex items-center gap-2 w-[80px] h-[28px]">
              <button
                disabled={quantity <= 0}
                onClick={() =>
                  setQuantity(
                    item.id,
                    activeVariantId,
                    Math.max(0, quantity - 1),
                  )
                }
                className="h-[20px] w-[20px] rounded-md border border-gray-300 text-[#525963] bg-[#F0F4F7]
                flex items-center justify-center leading-none
                 disabled:border-[#E6EBF0]  disabled:text-[#CED6DE] disabled:cursor-not-allowed disabled:bg-white"
              >
                -
              </button>
              <span className="w-6 text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                disabled={quantity >= stock}
                onClick={() =>
                  setQuantity(
                    item.id,
                    activeVariantId,
                    Math.min(stock, quantity + 1),
                  )
                }
                className="h-[20px] w-[20px] rounded-md border border-gray-300 text-[#525963] bg-[#F0F4F7] flex items-center justify-center leading-none
                 disabled:border-[#E6EBF0]  disabled:text-[#CED6DE] disabled:cursor-not-allowed disabled:bg-white"
              >
                +
              </button>
            </div>
            {/** price */}
            <div className="flex items-baseline gap-2 flex-col xl:flex-row">
              {hasDiscount && (
                <span className="text-price line-through text-[#D8392B]">
                  $
                  {quantity !== 0
                    ? (item.compareAtPrice! * quantity).toFixed(2)
                    : item.compareAtPrice!.toFixed(2)}
                </span>
              )}
              <span className="text-price text-[#575757]">
                $
                {quantity !== 0
                  ? (item.price * quantity).toFixed(2)
                  : item.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
};
