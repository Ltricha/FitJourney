import { useFoodLogStore } from "../../store/useFoodLogStore";
import type { FoodEntry } from "../../types/FoodEntry";

interface FoodListItemProps {
  entry: FoodEntry;
}

export default function FoodListItem({ entry }: FoodListItemProps) {
  const removeEntry = useFoodLogStore((state) => state.removeEntry);

  return (
    <div
      key={entry.food.id}
      className="p-2.5 border border-gray-300 border-l-(--primary-color) border-l-4 bg-white shadow group"
    >
      <div className="flex justify-between">
        <span className="font-semibold">
          {entry.quantity}x {entry.food.name}
        </span>
        <button
          className="opacity-0 group-hover:opacity-100 transition"
          onClick={() => removeEntry(entry.food.id)}
        >
          Remove
        </button>
      </div>
      <div className="flex justify-between text-gray-500 text-sm">
        <div>
          <span>{entry.food.calories * entry.quantity} kcal</span>
        </div>

        <span>{entry.timeStamp}</span>
      </div>
    </div>
  );
}
