import { Box, Container, Typography, Grid } from "@mui/material";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PaymentIcon from "@mui/icons-material/Payment";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import AssignmentReturnIcon from "@mui/icons-material/AssignmentReturn";

export default function Features() {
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
                  Free Standard Delivery
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  Complimentary shipping across campus dorms and residential
                  Israel.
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
                  Secure Payments
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  Visa, Mastercard, Bit, and verified Cash-on-Delivery options.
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
                  24/7 Student Support
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  Dedicated academic assistance hotline and active chat
                  representatives.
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
                  14-Day Easy Returns
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontSize: 12 }}
                >
                  Hassle-free locker exchange drop-off with full money-back
                  guarantee.
                </Typography>
              </Box>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}