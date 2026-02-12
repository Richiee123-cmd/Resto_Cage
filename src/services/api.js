import axios from "axios";

export const fetchMenu = async () => {
  const response = await axios.get(
    "https://zartek-task.vercel.app/api/resto-cafe"
  );

  console.log("API RAW:", response.data);

  return response.data; // MUST return .data
};
