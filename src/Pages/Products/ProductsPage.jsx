import { useSearchParams } from "react-router";
import { UseProducts } from "../../hooks/UseProducts";
import Products from "../../components/Products/Products";
import ProductFilters from "../../components/Products/ProductFilters";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import { useTranslation } from "react-i18next";
import Pagination from "@mui/material/Pagination";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

export default function ProductsPage() {

  const { t } = useTranslation();

  const [searchParams, setSearchParams] = useSearchParams();

  const categoryId = searchParams.get("categoryId");
  const page = Number(searchParams.get("page")) || 1;
  const limit = 12;

  const sortBy = searchParams.get("sortBy") || "name";
  const ascending = searchParams.get("ascending") !== "false";

  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
 const search = searchParams.get("search") || "";
  const { data, isPending, isError } = UseProducts(
    categoryId,
    page,
    limit,
    sortBy,
    ascending,
    minPrice || undefined,
    maxPrice || undefined,
     search || undefined
  );

  const handleSort = (event) => {
    const [sort, direction] = event.target.value.split("-");

    const params = new URLSearchParams(searchParams);

    params.set("sortBy", sort);
    params.set("ascending", direction);
    params.set("page", 1);

    setSearchParams(params);
  };

  const handlePrice = (event) => {
    const params = new URLSearchParams(searchParams);

    params.set(event.target.name, event.target.value);
    params.set("page", 1);

    setSearchParams(params);
  };

  const totalPages = data
    ? Math.ceil(data.totalCount / data.limit)
    : 0;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>

      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 3 }}>

          <ProductFilters
            categoryId={categoryId}
            minPrice={minPrice}
            maxPrice={maxPrice}
            handlePrice={handlePrice}

          />

        </Grid>

      
        <Grid size={{ xs: 12, md: 9 }}>

          <Box sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
            mb: 3
          }}>

            <Typography color="text.secondary">
              {data?.totalCount || 0} Products found
            </Typography>

            <TextField
              select
              label={t("products.sortBy")}
              value={`${sortBy}-${ascending}`}
              onChange={handleSort}
              size="small"
              sx={{ width: 220 }}
            >

              <MenuItem value="name-true">
                {t("products.nameAsc")}
              </MenuItem>

              <MenuItem value="name-false">
                {t("products.nameDesc")}
              </MenuItem>

              <MenuItem value="price-true">
                {t("products.priceAsc")}
              </MenuItem>

              <MenuItem value="price-false">
                {t("products.priceDesc")}
              </MenuItem>

              <MenuItem value="rate-false">
                {t("products.rateDesc")}
              </MenuItem>

              <MenuItem value="rate-true">
                {t("products.rateAsc")}
              </MenuItem>

            </TextField>

          </Box>

          {isPending ? (
            <CircularProgress />
          ) : isError ? (
            <Alert severity="error">
              {t("home.loadProductsError")}
            </Alert>
          ) : !data?.data?.length ? (
            <Alert severity="info">
              {t("home.noProducts")}
            </Alert>
          ) : (
            <Products
              title={t("home.products")}
              products={data?.data}
            />
          )}
          {totalPages > 1 && (
            <Box sx={{
              display: "flex",
              justifyContent: "center",
              my: 4
            }}>

              <Pagination
                count={totalPages}
                page={page}
                color="primary"
                onChange={(event, value) => {
                  const params = new URLSearchParams(searchParams);
                  params.set("page", value);
                  setSearchParams(params);
                }}
              />

            </Box>
          )}

        </Grid>

      </Grid>

    </Container>
  );
}