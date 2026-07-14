import { useFoodLogStore } from "../../store/useFoodLogStore";
import FoodListCollection from "./FoodListCollection";

export default function FoodList() {
  const foodLog = useFoodLogStore((state) => state.foodLog);
  const collectionsMap = new Map();

  for (const entry of foodLog.entries) {
    if (!collectionsMap.has(entry.timeStamp)) {
      collectionsMap.set(entry.timeStamp, {
        hour: entry.timeStamp,
        entries: [],
      });
    }

    collectionsMap.get(entry.timeStamp).entries.push(entry);
  }

  const collections = [...collectionsMap.values()];

  return (
    <div className="">
      <div className="flex flex-col gap-4 h-100 overflow-y-auto ">
        {collections.map((collection) => (
          <FoodListCollection collection={collection} />
        ))}
      </div>
    </div>
  );
}
