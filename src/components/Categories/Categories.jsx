import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CategoryItem from './CategoryItem';
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';
import { useTranslation } from 'react-i18next';

export default function Categories({ categories }) {

  const { t } = useTranslation();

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
          {t("home.categories")}
        </Typography>

        <Grid container spacing={3}>
          {categories.map((category) => (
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