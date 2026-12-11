import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";
export const UseProductDetails = (id) => {
    const language = useLanguageStore((state) => state.language);
  const getProductDetails = async () => {
  const response = await axiosInstance.get(`Products/${id}`);

  console.log("FULL RESPONSE:", response.data);

  return response.data;
}
    return useQuery({
        queryKey: ["products", id, language],
        queryFn: getProductDetails,
        staleTime: 1000*60*5
    })
}