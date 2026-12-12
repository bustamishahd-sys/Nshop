import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";

export default function Footer() {

  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: "background.paper", pt: 5, pb: 3 }}>

      <Container maxWidth="xl">

        <Grid container spacing={4}>

          {/* Logo */}
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>

            <Typography
              variant="h6"
              color="primary.main"
              fontWeight="bold"
              sx={{ mb: 2 }}
            >
              NEXORA
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {t("footer.description")}
            </Typography>

          </Grid>

          {/* Categories */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>

            <Typography fontWeight="bold" sx={{ mb: 2 }}>
              {t("footer.categories")}
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>

              <Link component={RouterLink} to="/products?categoryId=5"
                color="text.secondary" underline="hover">
                {t("footer.mobiles")}
              </Link>

              <Link component={RouterLink} to="/products?categoryId=6"
                color="text.secondary" underline="hover">
                {t("footer.clothes")}
              </Link>

              <Link component={RouterLink} to="/products?categoryId=7"
                color="text.secondary" underline="hover">
                {t("footer.electronics")}
              </Link>

              <Link component={RouterLink} to="/products?categoryId=8"
                color="text.secondary" underline="hover">
                {t("footer.shoes")}
              </Link>

            </Box>

          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>

            <Typography fontWeight="bold" sx={{ mb: 2 }}>
              {t("footer.quickLinks")}
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>

              <Link component={RouterLink} to="/"
                color="text.secondary" underline="hover">
                {t("nav.home")}
              </Link>

              <Link component={RouterLink} to="/products"
                color="text.secondary" underline="hover">
                {t("nav.shop")}
              </Link>

              <Link component={RouterLink} to="/profile"
                color="text.secondary" underline="hover">
                {t("footer.myAccount")}
              </Link>

              <Link component={RouterLink} to="/cart"
                color="text.secondary" underline="hover">
                {t("footer.shoppingCart")}
              </Link>

            </Box>

          </Grid>

          {/* Contact */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>

            <Typography fontWeight="bold" sx={{ mb: 2 }}>
              {t("footer.contactUs")}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {t("footer.palestine")}
            </Typography>

          </Grid>

        </Grid>

        <Divider sx={{ my: 4 }} />

        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
        >
          © 2026 NEXORA. {t("footer.rights")}
        </Typography>

      </Container>

    </Box>
  );
}