import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import ProductCard from "./ProductCard";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function Products({ title, products, categoryId }) {

  const { t } = useTranslation();

  if (!products?.length) return null;

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="xl">

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 3,
          }}
        >
          <Typography
            variant="h5"
            component="h2"
            sx={{
              fontSize: { xs: 24, md: 32 },
              fontWeight: "bold",
            }}
          >
            {title}
          </Typography>

          {categoryId != null && (
            <Button
              component={Link}
              to={`/products?categoryId=${categoryId}`}
              variant="outlined"
            >
              {t("home.viewAll")}
            </Button>
          )}
        </Box>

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
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </Box>

      </Container>
    </Box>
  );
}