import { BuilderPanel } from "./components/BuilderPanel";
import { ReviewPanel } from "./components/ReviewPanel";

function App() {
  return (
    <div className="w-screen flex flex-col md:flex-row gap-5 xl:flex-col md:px-[7.5vh] md:py-10 items-center sm:items-center md:items-start ">
      <h1 className="flex md:hidden text-[38px]  font-bold">{`Let’s get started!`}</h1>
      <BuilderPanel />
      <ReviewPanel />
    </div>
  );
}

export default App;
