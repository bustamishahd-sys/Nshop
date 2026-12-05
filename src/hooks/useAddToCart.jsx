
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import authAxiosInstance from "../api/authAxiosInstance";
import { useQueryClient } from "@tanstack/react-query";

export default function useAddToCart() {
  const queryClient = useQueryClient();
  const addToCart = async (productId) => {
    const response = await authAxiosInstance.post("Carts", {
      ProductId: productId,
      Count: 1,
    });

    return response.data;
  };

  return useMutation({
    mutationFn: addToCart,

    onSuccess: () => {
      toast.success("Product added to cart successfully!");
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },

    onError: (error) => {
      console.log("Cart Error:", error);
      console.log("Status:", error.response?.status);
      console.log("Response:", error.response?.data);

      toast.error("Failed to add product to cart.");
    },
  });
}
