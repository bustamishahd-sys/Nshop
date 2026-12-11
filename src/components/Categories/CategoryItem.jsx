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
        bgcolor: "primary.light",
        borderRadius: 2,
        boxShadow: "none",
        backgroundImage: "none",
      }}
    >
      <CardActionArea component={Link} to={`/products?categoryId=${category.id}`}>

        <CardMedia
          component="img"
          image={category.image}
          alt={category.name}
          sx={{
            height: 140,
            objectFit: "contain",
            p: 2,
          }}
        />

        <CardContent sx={{ textAlign: "center" }}>
          <Typography
            variant="h6"
            component="div"
            color="text.primary"
          >
            {category.name}
          </Typography>
        </CardContent>

      </CardActionArea>
    </Card>
  );
}