import { useState } from "react";
import { useCart } from "../context/CartContext";

function DishCard({ dish }) {
  const [count, setCount] = useState(0);
  const { addItem, removeItem } = useCart();

  const isAvailable = dish.dish_Availability;

  const handleAdd = () => {
    if (!isAvailable) return;
    setCount(prev => prev + 1);
    addItem();
  };

  const handleRemove = () => {
    if (count > 0) {
      setCount(prev => prev - 1);
      removeItem();
    }
  };

  return (
    <div className="border-b p-4 bg-white">
      <div className="flex justify-between items-start gap-4">

        {/* LEFT SECTION */}
        <div className="flex-1">

          {/* Veg / Non-Veg Dot + Title */}
          <div className="flex items-center gap-2 mb-2">
            <div
              className={`w-4 h-4 border-2 flex items-center justify-center ${
                dish.dish_Type === "veg"
                  ? "border-green-600"
                  : "border-red-600"
              }`}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  dish.dish_Type === "veg"
                    ? "bg-green-600"
                    : "bg-red-600"
                }`}
              />
            </div>

            <h2 className="font-semibold text-lg">
              {dish.dish_name}
            </h2>
          </div>

          {/* Price */}
          <p className="text-gray-700 font-medium">
            SAR {dish.dish_price}
          </p>

          {/* Description */}
          <p className="text-gray-500 text-sm mt-1">
            {dish.dish_description}
          </p>

          {/* Customization */}
          {dish.addonCat?.length > 0 && (
            <p className="text-red-500 text-sm mt-2">
              Customization available
            </p>
          )}

          {/* Not Available */}
          {!isAvailable && (
            <p className="text-red-500 mt-2 font-medium">
              Not available
            </p>
          )}

          {/* Add Button */}
          {isAvailable && (
            <div className="mt-3">
              <div className="flex items-center bg-green-600 text-white rounded-full w-28 justify-between px-3 py-1">
                <button onClick={handleRemove}>-</button>
                <span>{count}</span>
                <button onClick={handleAdd}>+</button>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col items-end">

          {/* Calories */}
          <p className="text-sm text-gray-600 font-medium mb-2">
            {dish.dish_calories} Calories
          </p>

          {/* Image */}
          <img
            src={dish.dish_image}
            alt={dish.dish_name}
            className="w-24 h-24 object-cover rounded-lg"
          />
        </div>

      </div>
    </div>
  );
}

export default DishCard;
