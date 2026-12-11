import { Box, Container, Typography, Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export default function Hero({ banners }) {

  const { t } = useTranslation();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!banners?.length) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners]);

  if (!banners?.length) return null;

  const banner = banners[currentIndex] || banners[0];

  const handleClick = () => {
    if (banner.linkType === "Category") {
      navigate(`/products?categoryId=${banner.linkValue}`);
    }
  };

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
              {banner.title}
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {banner.subtitle}
            </Typography>

            <Button
              variant="contained"
              onClick={handleClick}
            >
              {t("hero.shopNow")}
            </Button>
          </Box>

          <Box
            component="img"
            src={banner.image}
            alt={banner.title}
            onClick={handleClick}
            sx={{
              width: { xs: "100%", md: "45%" },
              height: 320,
              borderRadius: 3,
              objectFit: "cover",
              cursor: "pointer",
            }}
          />
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 1,
            mt: 4,
          }}
        >
          {banners.map((item, index) => (
            <Box
              key={item.id}
              component="button"
              aria-label={`Banner ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              sx={{
                width: 12,
                height: 12,
                border: "none",
                borderRadius: "50%",
                cursor: "pointer",
                bgcolor:
                  currentIndex === index
                    ? "primary.main"
                    : "text.disabled",
              }}
            />
          ))}
        </Box>

      </Container>
    </Box>
  );
}