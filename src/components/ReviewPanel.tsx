import { ReviewItemCard } from "./ReviewItemCard";
import productsData from "../data/products.json";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";

const categoryLabels: Record<Product["category"], string> = {
  cameras: "Cameras",
  plan: "Plan",
  sensors: "Sensors",
  accessories: "Accessories",
};

export const ReviewPanel = () => {
  const products = productsData as Product[];
  const { cart, saveSystem } = useCart();

  const activeLines = cart.filter((line) => line.quantity > 0);
  const compareTotal = activeLines.reduce((sum, line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return sum;
    const unitCompare = product.compareAtPrice ?? product.price;
    return sum + unitCompare * line.quantity;
  }, 0);

  const total = activeLines.reduce((sum, line) => {
    const product = products.find((p) => p.id === line.productId);
    if (!product) return sum;
    return sum + product.price * line.quantity;
  }, 0);

  const savings = compareTotal - total;
  const categories: Product["category"][] = [
    "cameras",
    "sensors",
    "accessories",
    "plan",
  ];

  return (
    <div className="flex flex-col xl:flex-row lg:justify-between bg-[#EDF4FF] lg:p-15 md:w-1/3 xl:w-full w-full px-5">
      <h2 className="flex xl:hidden text-category-label text-[#484848] mb-5">
        REVIEW
      </h2>

      {/** left side */}
      <div className="w-full xl:w-[50%]">
        <div className="xl:w-[552px] xl:h-[75px] w-full">
          <h1 className="text-review-title text-[#484848] mb-3">
            Your security system
          </h1>
          <p className="text-description text-[#1F1F1FBF]">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>
        </div>

        <div>
          <hr className="mt-2 text-[#A8B2BD]" />
          {categories.map((cat) => {
            const linesInCategory = activeLines.filter((line) => {
              const product = products.find((p) => p.id === line.productId);
              return product?.category === cat;
            });

            if (linesInCategory.length === 0) return null;

            return (
              <div key={cat}>
                <h4 className="text-category-label text-[#A8B2BD] mt-3">
                  {categoryLabels[cat]}
                </h4>

                {linesInCategory.map((line) => {
                  const product = products.find((p) => p.id === line.productId);
                  if (!product) return null;
                  return (
                    <ReviewItemCard
                      key={`${line.productId}::${line.variantId}`}
                      item={product}
                      variantId={line.variantId}
                    />
                  );
                })}
                <hr className="mt-1 text-[#A8B2BD]" />
              </div>
            );
          })}

          <div className="flex items-center gap-3 py-2">
            <img
              src="/bundle-builder/items/icons/shipping.png"
              alt="Fast Shipping"
              className="object-cover shrink-0"
            />
            <span className="text-review-item flex-1 text-[#0B0D10]">
              Fast Shipping
            </span>
            <span className="flex items-baseline gap-1">
              <span className="text-review-price text-[#6F7882]">$5.99</span>
              <span className="text-review-item text-[#4E2FD2] font-bold">
                FREE
              </span>
            </span>
          </div>
        </div>
      </div>

      {/** right side */}
      <div className="w-full xl:w-[40%] flex flex-col gap-2 mt-3">
        <div className="flex sm:flex-row xl:flex-col w-full flex-row">
          <div className="flex sm:flex-col md:flex-row gap-8 pt-4 items-center">
            <img
              src="/bundle-builder/items/icons/Satisfaction-Badge-05.png"
              className="xl:w-[131px] xl:h-[131px] lg:w-[78px] lg:h-[78px]"
              alt=""
            />
            <div className="xl:flex flex-col gap-3 w-[330px] h-[80px] hidden w-full">
              <h3 className="text-shopping-title text-[#1F1F1F]">
                30-day hassle-free returns
              </h3>
              <p className="text-guarantee-description text-gray-600">
                If you're not totally in love with the product, we will refund
                you 100%.
              </p>
            </div>
          </div>
          <div className="flex xl:justify-between flex-col xl:flex-row items-end w-full gap-2">
            <div className="border rounded-[3px]  p-1 bg-[#4E2FD2]">
              <p className="text-price-pill text-white">
                as low as ${(total / 12).toFixed(2)}/mo
              </p>
            </div>

            <p className="flex text-total text-[#4E2FD2] items-end">
              {savings > 0 && (
                <span className="text-total-compare text-[#6F7882] mr-1">
                  ${compareTotal.toFixed(2)}
                </span>
              )}
              ${total.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="flex items-center flex-col gap-2">
          {savings > 0 && (
            <p className="text-savings-message text-[#0AA288]">
              Congrats! You're saving ${savings.toFixed(2)} on your security
              bundle!
            </p>
          )}
          <button className="text-review-btn text-center bg-[#4E2FD2] w-full rounded-[7px] text-white">
            Checkout
          </button>
          <p
            onClick={saveSystem}
            className="text-save-system cursor-pointer text-[#484848]"
          >
            Save my system for later
          </p>
        </div>
      </div>
    </div>
  );
};
