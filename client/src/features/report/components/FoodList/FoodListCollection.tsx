import type { FoodEntry } from "../../types/FoodEntry";
import FoodListItem from "./FoodListItem";

interface FoodListCollectionProps {
  collection: { hour: string; entries: FoodEntry[] };
}

export default function FoodListCollection({
  collection,
}: FoodListCollectionProps) {
  const totalCalories = collection.entries.reduce(
    (acc, entry) => acc + entry.food.calories * entry.quantity,
    0,
  );

  return (
    <div className="">
      <div className="flex justify-between font-semibold text-xl text-primary border-b mb-2 py-2">
        <div>{collection.hour}</div>
        <div>{totalCalories} kcal</div>
      </div>
      <div className="flex flex-col gap-2.5">
        {collection.entries.map((entry: FoodEntry) => (
          <FoodListItem entry={entry} />
        ))}
      </div>
    </div>
  );
}
