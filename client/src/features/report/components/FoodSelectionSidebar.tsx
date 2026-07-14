import { useEffect, useState } from "react";
import { reportService } from "../services/ReportService";
import type { Food } from "../types/Food";
import { useFoodLogStore } from "../store/useFoodLogStore";
import Searchbar from "./Searchbar";

interface FoodSelectionSidebarProps {
  sidebar: { isOpen: boolean; setIsOpen: (e: boolean) => void };
}

export default function FoodSelectionSidebar({
  sidebar,
}: FoodSelectionSidebarProps) {
  const [foods, setFoods] = useState([]);
  const addEntry = useFoodLogStore((state) => state.addEntry);

  const date = new Date();

  const currentTime = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const [time, setTime] = useState(currentTime);

  useEffect(() => {
    const loadFoods = async () => {
      try {
        const data = await reportService.getAll();
        setFoods(data);
      } catch (error) {
        console.error(error);
      }
    };
    loadFoods();
  }, []);

  if (!foods || !foods.length) {
    return <>Items could not be loaded.</>;
  }

  return (
    <aside
      className={`relative -mt-8 right-0 overflow-hidden bg-background-secondary shadow-md transition-all  ${sidebar.isOpen ? "w-100" : "w-0"}`}
    >
      <div className="flex p-5">
        <button
          onClick={() => {
            sidebar.setIsOpen(false);
          }}
        >
          Close
        </button>
        <span>Meal builder</span>
      </div>
      <hr className="text-gray-200" />
      <div className="p-5">
        <input
          type="time"
          id="time"
          name="time"
          value={time}
          onChange={(e) => {
            setTime(e.currentTarget.value);
          }}
        />

        <Searchbar />

        <div className="">results: 10</div>

        <div className="flex flex-col justify-between h-100 overflow-scroll">
          {foods.map((food: Food) => (
            <div className="flex justify-between p-3 shadow-md rounded-(--border-radius)">
              <div>
                <p className="font-medium text-(--primary-color)">
                  {food.name}
                </p>
                <div>
                  <p>quantity: 5</p>
                  <p>{food.calories} kcal</p>
                </div>
              </div>

              <button
                onClick={() =>
                  addEntry({
                    food: food,
                    quantity: 1,
                    timeStamp: time,
                  })
                }
              >
                Add
              </button>
            </div>
          ))}
        </div>
        <div>
          <span>1</span>
          <span>2</span>
        </div>
      </div>
    </aside>
  );
}
