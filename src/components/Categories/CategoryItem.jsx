import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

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
      <CardActionArea>
        <CardContent
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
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