import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Link } from 'react-router';

export default function CategoryItem({ category }) {
  return (
    <Card
      sx={{
        width: "100%",
        height: "100%",
        bgcolor: "background.paper",
        borderRadius: 3,
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
        backgroundImage: "none",
        transition: "all 0.3s ease",

        "&:hover": {
          borderColor: "primary.main",
          transform: "translateY(-4px)",
          boxShadow: 2,
        },

        "&:hover .category-image": {
          transform: "scale(1.08)",
        },
      }}
    >
      <CardActionArea
        component={Link}
        to={`/products?categoryId=${category.id}`}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          p: 2,
        }}
      >
        <CardMedia
          className="category-image"
          component="img"
          image={category.image}
          alt={category.name}
          sx={{
            width: "100%",
            height: { xs: 90, md: 110 },
            objectFit: "contain",
            borderRadius: 2,
            transition: "transform 0.3s ease",
          }}
        />

        <CardContent
          sx={{
            textAlign: "center",
            p: 0,
            pt: 2,
          }}
        >
          <Typography
            component="h3"
            color="text.primary"
            sx={{
              fontSize: { xs: 14, md: 15 },
              fontWeight: 600,
            }}
          >
            {category.name}
          </Typography>

          {category.productsCount != null && (
            <Typography
              color="text.secondary"
              sx={{
                fontSize: 12,
                mt: 0.5,
              }}
            >
              {category.productsCount}
            </Typography>
          )}
        </CardContent>
      </CardActionArea>
    </Card>
  );
}