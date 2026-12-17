import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Divider from "@mui/material/Divider";
import TuneIcon from "@mui/icons-material/Tune";
import { useTranslation } from "react-i18next";
import { UseCategories } from "../../hooks/UseCategories";

export default function ProductFilters({
  minPrice,
  maxPrice,
  categoryId,
  handlePrice
}) {

  const { t } = useTranslation();

  const { data: categories } = UseCategories();

  const categoryStyle = {
    m: 0,
    px: 1,
    py: 0.25,
    borderRadius: 2,
    transition: "background-color 0.2s ease",

    "& .MuiFormControlLabel-label": {
      fontSize: 14,
      color: "text.secondary",
    },

    "&:hover": {
      bgcolor: "action.hover",
    },

    "&:has(.Mui-checked)": {
      bgcolor: "action.selected",

      "& .MuiFormControlLabel-label": {
        color: "primary.main",
        fontWeight: 600,
      },
    },
  };

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      bgcolor: "background.default",
    },

    "& .MuiInputBase-input": {
      fontSize: 14,
    },
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        bgcolor: "background.paper",
        backgroundImage: "none",
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >

      {/* Filters Header */}

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 2,
        }}
      >
        <TuneIcon sx={{ color: "primary.main", fontSize: 22 }} />

        <Typography
          component="h2"
          sx={{
            fontSize: 20,
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          {t("products.filters")}
        </Typography>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Categories */}

      <Typography
        sx={{
          fontSize: 16,
          fontWeight: 600,
          color: "text.primary",
          mb: 1.5,
        }}
      >
        {t("home.categories")}
      </Typography>

      <RadioGroup
        name="categoryId"
        value={categoryId ?? ""}
        onChange={handlePrice}
        sx={{ gap: 0.5 }}
      >
        <FormControlLabel
          value=""
          control={<Radio size="small" />}
          label={t("products.allCategories")}
          sx={categoryStyle}
        />

        {categories?.map((category) => (
          <FormControlLabel
            key={category.id}
            value={category.id}
            control={<Radio size="small" />}
            label={category.name}
            sx={categoryStyle}
          />
        ))}
      </RadioGroup>

      <Divider sx={{ my: 2.5 }} />

      {/* Price Filters */}

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <TextField
          label={t("products.minPrice")}
          name="minPrice"
          type="number"
          size="small"
          value={minPrice ?? ""}
          onChange={handlePrice}
          fullWidth
          sx={inputStyle}
        />

        <TextField
          label={t("products.maxPrice")}
          name="maxPrice"
          type="number"
          size="small"
          value={maxPrice ?? ""}
          onChange={handlePrice}
          fullWidth
          sx={inputStyle}
        />
      </Box>

    </Paper>
  );
}