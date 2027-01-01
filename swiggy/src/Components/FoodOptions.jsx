import { imageGridCards } from "../Utils/foodData.jsx";
import FoodCard from "./FoodCard.jsx";
export default function FoodOptions() {
  return (
    <>
      <div className="w-[80%] container mx-70 flex flex-wrap my-20 gap-5">
        {imageGridCards.map((foodItem) => (
          <FoodCard key={foodItem.id} foodData={foodItem} />
        ))}
      </div>
    </>
  );
}
