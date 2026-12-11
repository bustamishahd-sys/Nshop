import { Box, Container, Typography, Grid } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PaymentIcon from "@mui/icons-material/Payment";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";
import { useTranslation } from "react-i18next";

export default function Features() {
  const { t } = useTranslation();

  return (
    <Box sx={{ py: 4, bgcolor: "background.paper" }}>
      <Container maxWidth="xl">
        <Grid container spacing={3}>

          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "primary.light",
                p: 2,
                borderRadius: 2,
                width: "100%",
              }}
            >
              <LocalShippingOutlinedIcon
                sx={{
                  fontSize: 35,
                  color: "primary.main",
                  backgroundColor: "secondary.main",
                  borderRadius: "20%",
                  p: 1,
                  flexShrink: 0,
                }}
              />

              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "text.primary",
                    fontSize: 16,
                  }}
                >
                  {t("features.shipping")}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  {t("features.shippingDescription")}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "primary.light",
                p: 2,
                borderRadius: 2,
                width: "100%",
              }}
            >
              <PaymentIcon
                sx={{
                  fontSize: 35,
                  color: "primary.main",
                  backgroundColor: "secondary.main",
                  borderRadius: "20%",
                  p: 1,
                  flexShrink: 0,
                }}
              />

              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "text.primary",
                    fontSize: 16,
                  }}
                >
                  {t("features.payment")}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  {t("features.paymentDescription")}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "primary.light",
                p: 2,
                borderRadius: 2,
                width: "100%",
              }}
            >
              <SupportAgentIcon
                sx={{
                  fontSize: 35,
                  color: "primary.main",
                  backgroundColor: "secondary.main",
                  borderRadius: "20%",
                  p: 1,
                  flexShrink: 0,
                }}
              />

              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "text.primary",
                    fontSize: 16,
                  }}
                >
                  {t("features.support")}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  {t("features.supportDescription")}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }} sx={{ display: "flex" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                bgcolor: "primary.light",
                p: 2,
                borderRadius: 2,
                width: "100%",
              }}
            >
              <AssignmentReturnIcon
                sx={{
                  fontSize: 35,
                  color: "primary.main",
                  backgroundColor: "secondary.main",
                  borderRadius: "20%",
                  p: 1,
                  flexShrink: 0,
                }}
              />

              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    color: "text.primary",
                    fontSize: 16,
                  }}
                >
                  {t("features.returns")}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  {t("features.returnsDescription")}
                </Typography>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}