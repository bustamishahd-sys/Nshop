import authAxiosInstance from '../api/authAxiosInstance' 
import { useMutation } from '@tanstack/react-query'
import { useQueryClient } from '@tanstack/react-query'
export default function useRemoveItem() {
    const queryClient = useQueryClient();
    const removeItem = async (productId) => {
        const response = await authAxiosInstance.delete(`/Carts/${productId}`);
        return response.data;
    }
  return useMutation({
    mutationFn: removeItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    }
  });
}
