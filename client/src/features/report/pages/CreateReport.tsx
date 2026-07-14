import { useState } from "react";
import FoodList from "../components/FoodList/FoodList";
import FoodSelectionSidebar from "../components/FoodSelectionSidebar";
import ProgressBar from "../components/ProgressBar";
export default function CreateReport() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-full">
      <div className="w-full">
        <section>
          <div className="max-w-210 mx-auto bg-background-secondary rounded-default shadow-md p-5">
            Progress:
            <ProgressBar />
          </div>
        </section>
        <section className="py-5">
          <div className="max-w-210 mx-auto bg-background-secondary p-6 rounded-default shadow-md">
            <div className="flex justify-between">
              <button
                className="button"
                onClick={() => {
                  setIsOpen(true);
                }}
              >
                Add food to list
              </button>

              <button>Clear all</button>
            </div>

            <FoodList />
          </div>
        </section>
        <button>Save report</button>
      </div>
      <FoodSelectionSidebar sidebar={{ isOpen, setIsOpen }} />
    </div>
  );
}
