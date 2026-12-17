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
        py: { xs: 4, md: 6 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="xl">
        <Typography
          variant="h5"
          component="h2"
          color="text.primary"
          sx={{
            mb: 3,
            fontSize: { xs: 24, md: 28 },
            fontWeight: 700,
          }}
        >
          {t("home.categories")}
        </Typography>

        <Grid
          container
          columns={{ xs: 4, sm: 6, md: 10, lg: 14 }}
          spacing={{ xs: 1.5, md: 2 }}
        >
          {categories?.map((category) => (
            <Grid
              key={category.id}
              size={2}
            >
              <CategoryItem category={category} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}