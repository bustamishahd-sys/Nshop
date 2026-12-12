import useCart from '../../hooks/useCart';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import CartItem from '../../components/Cart/CartItem';
import CartSummary from '../../components/Cart/CartSummary';
import useClearCart from '../../hooks/useClearCart';
import { toast } from 'react-toastify';
import ClearIcon from '@mui/icons-material/Clear';
import { useTranslation } from 'react-i18next';
import Container from '@mui/material/Container';
export default function Cart() {

  const { t } = useTranslation();

  const { mutate: clearCart, isPending: isClearPending } = useClearCart();
  const { data, isPending, isError } = useCart();

  if (isPending) {
    return <CircularProgress />;
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("cart.loadError")}
      </Alert>
    );
  }

  if (data.items.length === 0) {
    return (
      <Box>
        <Typography>
          {t("cart.empty")}
        </Typography>

        <Button component={Link} to="/">
          {t("hero.shopNow")}
        </Button>
      </Box>
    );
  }

  const handleClearCart = () => {
    clearCart(undefined, {
      onSuccess: () => {
        toast.success(t("cart.clearSuccess"));
      },
      onError: () => {
        toast.error(t("cart.clearError"));
      }
    });
  };

return (
  <Container maxWidth="xl" sx={{ my: 4 }}>

    <Box sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
      gap: 4
    }}>

      <Box>
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2
        }}>

          <Typography variant="h5" fontWeight="bold">
            {t("cart.title")}
          </Typography>

          <Button
            color="error"
            startIcon={<ClearIcon />}
            onClick={handleClearCart}
            disabled={isClearPending}
          >
            {t("cart.clearCart")}
          </Button>

        </Box>

        {data.items.map((item) => (
          <CartItem key={item.productId} item={item} />
        ))}

      </Box>

      <Box>
        <CartSummary totalPrice={data.cartTotal} />
      </Box>

    </Box>

  </Container>
);
}