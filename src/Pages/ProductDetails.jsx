
import { useNavigate, useParams } from "react-router";
import { UseProductDetails } from "../hooks/UseProductDetails";
import useAddToCart from "../hooks/useAddToCart";
import { useAuthStore } from "../store/useAuthStore";

import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import CardMedia from "@mui/material/CardMedia";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Rating from "@mui/material/Rating";
import Divider from "@mui/material/Divider";
import { Button, CardContent, Chip } from "@mui/material";
export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = useAuthStore((state) => state.token);

  const { data, isPending, isError } = UseProductDetails(id);

  const {
    mutate: addToCart,
    isPending: addToCartPending,
  } = useAddToCart();

  const product = data?.response;
  const inStock = product?.inStock;

  const handleAddToCart = () => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!product) return;

    addToCart(product.id ?? id);
  };

  if (isPending) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 5,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error" sx={{ mt: 3 }}>
        Failed to load product details.
      </Alert>
    );
  }

  if (!product) {
    return (
      <Alert severity="warning" sx={{ mt: 3 }}>
        Product not found.
      </Alert>
    );
  }

  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: 4,
        }}
      >
        <Card>
          <CardMedia
            component="img"
            image={product.image}
            alt={product.name}
            sx={{
              maxHeight: 400,
              objectFit: "contain",
            }}
          />
          <CardContent />
        </Card>


        <Box>
          <Typography variant="h4" sx={{ mb: 2 }}>
            {product.name}
          </Typography>

          <Rating
            value={Number(product.rate) || 0}
            precision={0.5}
            readOnly
          />

          <Typography
            variant="h4"
            color="primary"
            sx={{ my: 2 }}
          >
            ${product.price}
          </Typography>

          {inStock != null && (
            <Chip
              label={inStock ? "In Stock" : "Out of Stock"}
              color={inStock ? "success" : "error"}
              sx={{ mb: 2 }}
            />
          )}

          <Typography sx={{ mb: 3 }}>
            {product.description}
          </Typography>
       
<Button
  variant="contained"
  disabled={addToCartPending || inStock === false}
  onClick={handleAddToCart}
  sx={{
    textTransform: "none",
    px: 4,
    py: 1.2,
  }}
>
  {addToCartPending ? "Adding..." : "Add to Cart"}
</Button>

        </Box>
      </Box>

      <Divider sx={{ my: 3, borderBottomWidth: 3 }} />

      {/* Customer Reviews */}
      <Typography variant="h5" sx={{ mb: 2 }}>
        Customer Reviews
      </Typography>

      {Array.isArray(product.reviews) &&
      product.reviews.length > 0 ? (
        product.reviews.map((review, index) => (
          <Box key={review.id ?? index} sx={{ mb: 3 }}>
            <Rating
              value={
                Number(review.rate ?? review.rating) || 0
              }
              readOnly
              size="small"
            />

            <Typography>
              {review.comment}
            </Typography>

            <Divider sx={{ mt: 2 }} />
          </Box>
        ))
      ) : (
        <Typography color="text.secondary">
          No reviews yet.
        </Typography>
      )}
    </>
  );
}
