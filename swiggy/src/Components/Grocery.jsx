import { GroceryData } from "../Utils/GroceryData.jsx";
import GroceryCard from "./GroceryCard.jsx";
export default function Grocery() {
  return (
    <>
      <div className="mt-20 w-[80%] container mx-auto">
        <h1>Shop groceries on Instamart</h1>
        <div className="w-[80%] container mx-70 flex flex-wrap my-20 gap-5">
          {GroceryData.map((GroceryItem) => (
            <GroceryCard key={GroceryItem.id} foodData={GroceryItem} />
          ))}
        </div>
      </div>
    </>
  );
}
