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
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        transition: "all 0.3s ease",

        "&:hover": {
          borderColor: "primary.main",
          transform: "translateY(-4px)",
          boxShadow: 2,
        },

        "&:hover .product-image": {
          transform: "scale(1.05)",
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/products/${product.id}`}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          justifyContent: "flex-start",
        }}
      >

        {/* Discount */}

        {product.discount > 0 && (
          <Chip
            label={`-${product.discount}%`}
            color="error"
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              insetInlineEnd: 12,
              zIndex: 1,
              fontSize: 12,
              fontWeight: 600,
              height: 24,
              borderRadius: 1.5,
            }}
          />
        )}

        {/* Product Image */}

        <Box
          sx={{
            overflow: "hidden",
            bgcolor: "#FFFFFF",
            p: 2,
          }}
        >
          <CardMedia
            className="product-image"
            component="img"
            image={product.image}
            alt={product.name}
            sx={{
              width: "100%",
              height: { xs: 150, sm: 180, md: 210 },
              objectFit: "contain",
              transition: "transform 0.3s ease",
            }}
          />
        </Box>

        {/* Product Content */}

        <CardContent
          sx={{
            p: 2,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 1.5,

            "&:last-child": {
              pb: 2,
            },
          }}
        >

          {/* Product Name */}

          <Typography
            color="text.primary"
            sx={{
              fontSize: { xs: 14, md: 15 },
              fontWeight: 600,
              lineHeight: 1.5,
              minHeight: 45,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {product.name}
          </Typography>

          {/* Rating */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
              flexWrap: "wrap",
            }}
          >
            <Rating
              value={product.rate ?? product.Rating ?? 0}
              precision={0.5}
              size="small"
              readOnly
            />

            <Typography
              color="text.secondary"
              sx={{ fontSize: 12 }}
            >
              ({product.reviewsCount ?? 0})
            </Typography>
          </Box>

          {/* Product Price */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1,
              mt: "auto",
            }}
          >
            <Typography
              color="primary.main"
              sx={{
                fontSize: { xs: 17, md: 20 },
                fontWeight: 700,
              }}
            >
              {formatPrice(product.finalPrice ?? product.price)}
            </Typography>

            {product.discount > 0 &&
              product.finalPrice != null && (
                <Typography
                  color="text.secondary"
                  sx={{
                    fontSize: 13,
                    textDecoration: "line-through",
                  }}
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