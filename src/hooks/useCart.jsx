import { useQuery } from "@tanstack/react-query";
import authAxiosInstance from "../api/authAxiosInstance";
import { useAuthStore } from '../store/useAuthStore';
import { useLanguageStore } from "../store/languageStore";
export default function useCart() {
  const language = useLanguageStore((state) => state.language);
  const token = useAuthStore((state)=>state.token);
  const getCart = async()=>{
    const response = await authAxiosInstance.get(`Carts`);
    return response.data;
  }
  return useQuery({
 queryKey:["cart", language],
 queryFn:getCart,
 enabled:!!token,
 staleTime: 1000 * 60 * 5,
  }
  )
}
