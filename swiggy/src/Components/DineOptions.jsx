import { DineData } from "../Utils/DineData.jsx";
import DineCart from "./DineCart.jsx";

export default function DineOptions() {
  return (
    <div className="w-[80%] mx-auto mt-16">
      <h1 className="text-2xl font-bold text-gray-900">
        Discover best restaurants on Dineout
      </h1>

      <div className="mt-6 flex gap-5 overflow-x-auto pb-5">
        {DineData.map((RestData) => (
          <DineCart key={RestData?.info?.id} RestData={RestData} />
        ))}
      </div>
    </div>
  );
}
