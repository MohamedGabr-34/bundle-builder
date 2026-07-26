import React from "react";
import type { StepProps } from "../types/product";
import { ShoppingItemCard } from "./ShoppingItemCard";
import { useCart } from "../context/CartContext";

export const Step = ({
  items,
  num,
  category,
  isOpen,
  onToggle,
  onNext,
  isLast,
  icon,
}: StepProps) => {
  const { cart } = useCart();

  const selectedCount = items.filter((item) =>
    cart.some((line) => line.productId === item.id && line.quantity > 0),
  ).length;

  return (
    <div
      className={`p-4 w-full rounded-[10px] flex flex-col gap-4 ${
        isOpen ? "bg-[#edf4ff]" : "bg-white"
      }`}
    >
      <div>
        <h2 className="text-step-label text-[#484848]">step {num} of 4</h2>
        <hr className="mt-2 border-t border-[#d6e0f0]" />
      </div>

      <div className="flex flex-col items-center gap-3">
        <div
          className="flex flex-row items-center justify-between w-full cursor-pointer"
          onClick={onToggle}
        >
          <div className="flex items-center gap-2 grow">
            <img
              src={icon}
              alt=""
              className="w-5 h-5 md:h-6.5 md:w-6.5 lg:w-8 lg:h-8"
            />
            <p className="text-step-title text-[#484848] capitalize">
              Choose your {category}
            </p>
          </div>

          <div className="flex items-center gap-1 text-[#4E2FD2] shrink-0">
            <span
              className={`text-selected text-[#4E2FD2] ${
                isOpen ? "flex" : "flex md:hidden"
              }`}
            >
              {selectedCount} Selected
            </span>
            {isOpen ? (
              <img src="/items/icons/arrow-up.png" alt="" className="h-2 w-2" />
            ) : (
              <img
                src="/items/icons/arrow-down.png"
                alt=""
                className="h-2 w-2"
              />
            )}
          </div>
        </div>

        {isOpen && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-5 gap-4 w-full">
              {items.map((item) => (
                <ShoppingItemCard key={item.id} item={item} />
              ))}
            </div>

            {isLast ? (
              <p className="text-[#4E2FD2] font-medium">All done!</p>
            ) : (
              <button
                onClick={onNext}
                className="text-step-btn self-center border border-[#4E2FD2] px-4 py-2 text-[#4E2FD2] rounded-[7px] hover:bg-[#4E2FD2]/5 md:w-[242px] md:h-[39px] lg:w-[266px]"
              >
                Next: Choose your plan
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};
