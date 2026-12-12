import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";

export const UseProducts = (
    categoryId,
    page = 1,
    limit = 12,
    sortBy = "name",
    ascending = true,
    minPrice,
    maxPrice,
    search
) => {

    const language = useLanguageStore((state) => state.language);

    const getProducts = async () => {
        const response = await axiosInstance.get("Products", {
            params: {
                categoryId,
                page,
                limit,
                sortBy,
                ascending,
                minPrice,
                maxPrice,
                search
            }
        });

        return response.data.response;
    }

    return useQuery({
        queryKey: [
            "products",
            language,
            categoryId,
            page,
            limit,
            sortBy,
            ascending,
            minPrice,
            maxPrice,
            search
        ],
        queryFn: getProducts,
        staleTime: 1000 * 60 * 5
    })
}