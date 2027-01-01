import { GroceryData } from "../Utils/GroceryData.jsx";
import GroceryCard from "./GroceryCard.jsx";
export default function Grocery() {
  return (
    <>
      <div className="mt-20 w-[80%] container mx-auto">
        <h1 className="text-2xl font-bold">Shop groceries on Instamart</h1>
        <div className=" container mx-auto mt-5 flex flex-nowrap overflow-x-auto my-20 gap-5">
          {GroceryData.map((GroceryItem) => (
            <GroceryCard key={GroceryItem.id} foodData={GroceryItem} />
          ))}
        </div>
      </div>
    </>
  );
}
