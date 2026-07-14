import { useFoodLogStore } from "../store/useFoodLogStore";

export default function ProgressBar() {
  const foodLog = useFoodLogStore((state) => state.foodLog);

  const totalCalories = foodLog.entries.reduce(
    (acc, entry) => acc + entry.food.calories * entry.quantity,
    0,
  );

  const currentCalories = totalCalories;
  const targetCalories = 2000;

  const percentage = (100 / targetCalories) * currentCalories;

  return (
    <div className="">
      <div className="w-full bg-background-primary rounded-default relative">
        <div
          style={{ width: `${percentage}%`, transition: ".5s" }}
          className={`h-5 bg-primary text-light text-center rounded-default`}
        >
          <span className="absolute">
            {currentCalories} out of {targetCalories} calories
          </span>
        </div>
      </div>
    </div>
  );
}
