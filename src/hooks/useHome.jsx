import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";
export const useHome = () => {
    const language = useLanguageStore((state) => state.language);
    const getHome = async () => {
      const response = await axiosInstance.get(`Home`);
        return response.data.response;
        }
        return useQuery({
            queryKey: ['Home', language],
            queryFn: getHome,
            staleTime: 1000 * 60 * 5
        });
    }