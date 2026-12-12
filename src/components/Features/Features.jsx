
import { Box, Container, Typography, Grid } from "@mui/material";
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PaymentIcon from '@mui/icons-material/Payment';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import AssignmentReturnIcon from '@mui/icons-material/AssignmentReturn';
import { useTranslation } from "react-i18next";

export default function Features() {
  const { t } = useTranslation();

  const features = [
    {
      icon: LocalShippingIcon,
      title: "features.shipping",
      description: "features.shippingDescription",
    },
    {
      icon: PaymentIcon,
      title: "features.payment",
      description: "features.paymentDescription",
    },
    {
      icon: SupportAgentIcon,
      title: "features.support",
      description: "features.supportDescription",
    },
    {
      icon: AssignmentReturnIcon,
      title: "features.returns",
      description: "features.returnsDescription",
    },
  ];

return (
  <Box
    sx={{
      py: 3,
      bgcolor: "background.paper",
    }}
  >
    <Container maxWidth="xl">
      <Grid container spacing={3}>
        {features.map((feature) => (
          <Grid
            key={feature.title}
            size={{ xs: 12, sm: 6, md: 3 }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: {
                  xs: "flex-start",
                  md: "center",
                },
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  bgcolor: "action.hover",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <feature.icon
                  sx={{
                    fontSize: 28,
                    color: "primary.main",
                  }}
                />
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 15,
                    color: "text.primary",
                  }}
                >
                  {t(feature.title)}
                </Typography>

                <Typography
                  sx={{
                    fontSize: 12,
                    color: "text.secondary",
                    mt: 0.5,
                  }}
                >
                  {t(feature.description)}
                </Typography>
              </Box>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

}
