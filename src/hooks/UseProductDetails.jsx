import { useQuery } from "@tanstack/react-query";

import axiosInstance from "../api/axiosInstance";

export const UseProductDetails = (id) => {
  const getProductDetails = async () => {
  const response = await axiosInstance.get(`Products/${id}`);

  console.log("FULL RESPONSE:", response.data);

  return response.data;
}
    return useQuery({
        queryKey: ["products",id],
        queryFn: getProductDetails,
        staleTime: 1000*60*5
    })
}