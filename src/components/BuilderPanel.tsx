import { useState } from "react";
import { Step } from "./Step";
import productsData from "../data/products.json";
import type { Product } from "../types/product";

export const BuilderPanel = () => {
  const [openStep, setOpenStep] = useState<number | null>(1);

  const products = productsData as Product[];
  const cameraItems = products.filter((p) => p.category === "cameras");
  const planItems = products.filter((p) => p.category === "plan");
  const sensorsItems = products.filter((p) => p.category === "sensors");
  const accessoriesItems = products.filter((p) => p.category === "accessories");

  return (
    <div className="w-full md:w-3/4  xl:w-full flex  flex-col flex-wrap rounded-[10px]">
      <Step
        icon={"//bundle-builder/items/icons/livestream.png"}
        items={cameraItems}
        num={1}
        category="cameras"
        isOpen={openStep === 1}
        onToggle={() => setOpenStep(openStep === 1 ? null : 1)}
        onNext={() => setOpenStep(2)}
        isLast={false}
      />
      <Step
        items={planItems}
        icon={"/bundle-builder/items/icons/plan.png"}
        num={2}
        category="plan"
        isOpen={openStep === 2}
        onToggle={() => setOpenStep(openStep === 2 ? null : 2)}
        onNext={() => setOpenStep(3)}
        isLast={false}
      />
      <Step
        items={sensorsItems}
        icon={"/bundle-builder/items/icons/sensors.png"}
        num={3}
        category="sensors"
        isOpen={openStep === 3}
        onToggle={() => setOpenStep(openStep === 3 ? null : 3)}
        onNext={() => setOpenStep(4)}
        isLast={false}
      />
      <Step
        items={accessoriesItems}
        icon={"/bundle-builder/items/icons/accessories.png"}
        num={4}
        category="accessories"
        isOpen={openStep === 4}
        onToggle={() => setOpenStep(openStep === 4 ? null : 4)}
        onNext={() => {}}
        isLast={true}
      />
    </div>
  );
};
