import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Divider from "@mui/material/Divider";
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
 console.log(categories);
console.log(categories?.length);
  return (
    <Paper sx={{ p: 3 }}>

      <Typography variant="h6" sx={{ mb: 3 }}>
          {t("products.filters")}
      </Typography>


      <Typography variant="subtitle1">
        {t("home.categories")}
      </Typography>

      <RadioGroup
        name="categoryId"
        value={categoryId || ""}
        onChange={handlePrice}
      >

        <FormControlLabel
          value=""
          control={<Radio />}
          label={t("products.allCategories")}
        />

        {categories?.map((category) => (
          <FormControlLabel
            key={category.id}
            value={category.id}
            control={<Radio />}
            label={category.name}
          />
        ))}

      </RadioGroup>

      <Divider sx={{ my: 3 }} />

      <Box sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2
      }}>

        <TextField
          label={t("products.minPrice")}
          name="minPrice"
          type="number"
          size="small"
          value={minPrice}
          onChange={handlePrice}
          fullWidth
        />

        <TextField
          label={t("products.maxPrice")}
          name="maxPrice"
          type="number"
          size="small"
          value={maxPrice}
          onChange={handlePrice}
          fullWidth
        />

      </Box>

    </Paper>
  );
}