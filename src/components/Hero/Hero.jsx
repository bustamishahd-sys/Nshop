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
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexDirection: { xs: "column", md: "row" },
            gap: { xs: 4, md: 6 },
            minHeight: { md: 340 },
          }}
        >
          {/* Hero Content */}

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              textAlign: { xs: "center", md: "start" },
            }}
          >
            <Typography
              component="h1"
              variant="h3"
              sx={{
                fontWeight: 800,
                color: "text.primary",
                fontSize: {
                  xs: "2rem",
                  sm: "2.5rem",
                  md: "3rem",
                  lg: "3.5rem",
                },
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              {banner.title}
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: { xs: "15px", md: "18px" },
                lineHeight: 1.8,
                maxWidth: 450,
                mx: { xs: "auto", md: 0 },
                mb: 4,
              }}
            >
              {banner.subtitle}
            </Typography>

            <Button
              variant="contained"
              disableElevation
              onClick={handleClick}
              sx={{
                textTransform: "none",
                fontSize: "16px",
                fontWeight: 600,
                px: 4,
                py: 1.5,
                borderRadius: 2,
              }}
            >
              {t("hero.shopNow")}
            </Button>
          </Box>

          {/* Banner Image */}

          <Box
            component="img"
            src={banner.image}
            alt={banner.title}
            onClick={handleClick}
            sx={{
              display: "block",
              width: { xs: "100%", md: "55%" },
              height: "auto",
              maxHeight: { xs: 280, md: 380 },
              objectFit: "contain",
              borderRadius: 3,
              cursor: "pointer",
            }}
          />
        </Box>

        {/* Slider Dots */}

        {banners.length > 1 && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 1,
              mt: { xs: 3, md: 4 },
            }}
          >
            {banners.map((item, index) => (
              <Box
                key={item.id}
                component="button"
                type="button"
                aria-label={`Banner ${index + 1}`}
                aria-pressed={currentIndex === index}
                onClick={() => setCurrentIndex(index)}
                sx={{
                  width: currentIndex === index ? 28 : 9,
                  height: 9,
                  p: 0,
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  bgcolor:
                    currentIndex === index
                      ? "primary.main"
                      : "text.disabled",
                }}
              />
            ))}
          </Box>
        )}
      </Container>
    </Box>
  );
}