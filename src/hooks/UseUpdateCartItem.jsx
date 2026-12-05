import { useQueryClient } from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstance';

export default function UseUpdatCartItem() {
    const queryClient = useQueryClient();
const updateCartItem = async ({productId, count}) => {
    const response = await authAxiosInstance.patch(`/Carts/${productId}` ,{count});
    return response.data;
} 
  return useMutation({
    mutationFn: updateCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    }
  });
}
