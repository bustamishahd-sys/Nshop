import { Box, Container, Typography, Button } from "@mui/material";

export default function Hero() {
  return (
    <Box
      sx={{
        bgcolor: "primary.light",
        py: 10,
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 5,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h3"
              fontWeight="bold"
              color="text.primary"
              sx={{ mb: 2, fontSize: "2.5rem" }}
            >
              Everything You Need,
              <Box
                component="span"
                sx={{
                  color: "primary.main",
                  display: "block",
                  fontSize: "2.5rem",
                  fontWeight: "bold",
                }}
              >
                One Place.
              </Box>
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Discover top quality smartphones, clothing, electronics, and home
              essentials with fast local delivery across Israel and priority dorm drop-offs.
            </Typography>

            <Button variant="contained">
              Shop Now
            </Button>
          </Box>

          <Box
            component="img"
            src="/images/hero.webp"
            alt="Shopping"
            sx={{
              width: { xs: "100%", md: "45%" },
              borderRadius: 3,
              objectFit: "cover",
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}