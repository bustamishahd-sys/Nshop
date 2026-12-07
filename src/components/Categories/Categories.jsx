import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { UseCategories } from '../../hooks/UseCategories';
import CategoryItem from './CategoryItem';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

export default function Categories() {
  const { data, isPending, isError } = UseCategories();

  if (isPending) return <CircularProgress />;

  if (isError)
    return <Alert severity="error">Failed to fetch categories</Alert>;

  console.log(data);

  return (
    <Box
      sx={{
        py: 4,
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        <Typography
          variant="h5"
          component="h2"
          color="text.primary"
          sx={{
            mb: 2,
            fontSize: 32,
            fontWeight: 'bold',
          }}
        >
          Shop by Category
        </Typography>

        <Grid container spacing={3}>
          {data.map((category) => (
            <Grid
              key={category.id}
              size={{ xs: 12, sm: 6, md: 3 }}
            >
              <CategoryItem category={category} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}