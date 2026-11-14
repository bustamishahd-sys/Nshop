
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

import { UseProducts } from "../../hooks/UseProducts";
import ProductCard from "./ProductCard";

export default function Products() {
  const {data, isPending, isError} = UseProducts();
  if (isPending) 
    return <CircularProgress />
  if (isError) return
      <Alert severity="error">
        Failed to load products.
      </Alert>
  console.log(data);

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">
        <Typography
          variant="h5"
          component="h2"
          sx={{ mb: 3, fontSize: 32, fontWeight: "bold" }}
        >
          Shop by Products
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)",
            },
            gap: 3,
          }}
        >
       {Array.isArray(data) &&
  data.map((product) => (
    <ProductCard key={product.id} product={product} />
  ))}
        </Box>
      </Container>
    </Box>
  )}
