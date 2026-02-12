import { useEffect, useState } from "react";
import Navbar from "../Navbar";
import CategoryTabs from "../CategoryTab";
import DishCard from "../DishCard";
import { fetchMenu } from "../../services/api";

function Home() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(0);

useEffect(() => {
  const loadData = async () => {
    try {
      const res = await fetchMenu();
      console.log("FINAL RES:", res);

      if (res?.data && res.data.length > 0) {
        setData(res.data[0].table_menu_list);
      }
    } catch (error) {
      console.error("Error fetching menu:", error);
    }
  };

  loadData();
}, []);


  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      {data.length > 0 ? (
        <>
          <CategoryTabs
            categories={data}
            selected={selected}
            setSelected={setSelected}
          />

          <div>
            {data[selected]?.category_dishes?.map((dish) => (
              <DishCard key={dish.dish_id} dish={dish} />
            ))}
          </div>
        </>
      ) : (
        <p className="p-4">Loading menu...</p>
      )}
    </div>
  );
}

export default Home;
