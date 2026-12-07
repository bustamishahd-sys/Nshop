import { useMutation } from '@tanstack/react-query'
import authAxiosInstance from '../api/authAxiosInstance'
import { useQueryClient } from '@tanstack/react-query'

export default function useClearCart() {
    const queryClient = useQueryClient();
    const clearCart = async () => {
        const response = await authAxiosInstance.delete(`/Carts/clear`);
        return response.data;
    }
    
  return useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    }
  });
}
