import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import ProductCard from "./ProductCard";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function Products({ title, products, categoryId }) {

  const { t, i18n } = useTranslation();

  if (!products?.length) return null;

  return (
    <Box sx={{ py: { xs: 3, md: 5 } }}>
      <Container maxWidth="xl">

        {/* Section Header */}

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
            color="text.primary"
            sx={{
              fontSize: { xs: 24, md: 28 },
              fontWeight: 700,
            }}
          >
            {title}
          </Typography>

          {categoryId != null && (
            <Button
              component={Link}
              to={`/products?categoryId=${categoryId}`}
              endIcon={
                i18n.dir() === "rtl"
                  ? <ArrowBackIcon />
                  : <ArrowForwardIcon />
              }
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: 14,
                whiteSpace: "nowrap",
                borderRadius: 2,
              }}
            >
              {t("home.viewAll")}
            </Button>
          )}
        </Box>

        {/* Products Grid */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2, minmax(0, 1fr))",
              sm: "repeat(3, minmax(0, 1fr))",
              md: "repeat(4, minmax(0, 1fr))",
              lg: "repeat(5, minmax(0, 1fr))",
            },
            gap: { xs: 1.5, md: 2 },
          }}
        >
          {products.slice(0, 5).map((product) => (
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