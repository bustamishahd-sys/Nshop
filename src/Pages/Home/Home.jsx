import Categories from '../../components/Categories/Categories.jsx';
import Features from '../../components/Features/Features.jsx';
import Hero from '../../components/Hero/Hero.jsx';
import Products from '../../components/Products/Products.jsx';
import { useHome } from '../../hooks/useHome';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { useTranslation } from "react-i18next";

export default function Home() {

  const { t } = useTranslation();
  const { data, isPending, isError } = useHome();

  if (isPending) return <CircularProgress />;

  if (isError)
    return (
      <Alert severity="error">
        {t("home.loadHomeError")}
      </Alert>
    );

  return (
    <>
      <Hero banners={data.banners} />

      <Features />

      <Categories categories={data.categories} />

      <Products
        title={t("home.deals")}
        products={data.deals}
      />

      <Products
        title={t("home.newArrivals")}
        products={data.newArrivals}
      />

      <Products
        title={t("home.bestSellers")}
        products={data.bestSellers}
      />

      <Products
        title={t("home.topRated")}
        products={data.topRated}
      />

      {data.categorySections.map((section) => (
        <Products
          key={section.categoryId}
          title={section.categoryName}
          products={section.products}
          categoryId={section.categoryId}
        />
      ))}
    </>
  );
}