import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import CardMedia from "@mui/material/CardMedia";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export default function ProductCard({ product }) {

  const { i18n } = useTranslation();

  const formatPrice = (price) => {
    return new Intl.NumberFormat(i18n.language, {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <Card
      sx={{
        bgcolor: "background.paper",
        backgroundImage: "none",
        position: "relative",
        height: "100%",
      }}
    >
      <CardActionArea
        component={Link}
        to={`/products/${product.id}`}
      >

        {product.discount > 0 && (
          <Chip
            label={`-${product.discount}%`}
            color="error"
            size="small"
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              zIndex: 1,
            }}
          />
        )}

        <CardMedia
          component="img"
          image={product.image}
          alt={product.name}
          sx={{
            height: 220,
            objectFit: "contain",
            p: 2,
          }}
        />

        <CardContent>

          <Typography color="text.primary">
            {product.name}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              my: 1,
            }}
          >
            <Rating
              value={product.rate ?? product.Rating ?? 0}
              precision={0.5}
              readOnly
            />

            <Typography
              variant="body2"
              color="text.secondary"
            >
              ({product.reviewsCount ?? 0})
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Typography variant="h6" color="primary">
              {formatPrice(product.finalPrice ?? product.price)}
            </Typography>

            {product.discount > 0 &&
              product.finalPrice != null && (
              <Typography
                color="text.secondary"
                sx={{ textDecoration: "line-through" }}
              >
                {formatPrice(product.price)}
              </Typography>
            )}

          </Box>

        </CardContent>
      </CardActionArea>
    </Card>
  );
}