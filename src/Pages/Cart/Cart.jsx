import useCart from '../../hooks/useCart';
import { useAuthStore } from '../../store/useAuthStore'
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
import IconButton from '@mui/material/IconButton';
import ClearIcon from '@mui/icons-material/Clear';
export default function Cart() {
    const { mutate: clearCart, isPending: isClearPending } = useClearCart();
    const token = useAuthStore((state)=>state.token);
    const {data,isPending,isError} = useCart();
    if(!token){
        return (
            <Box sx={{textAlign:'center',py:10}}>
                <Typography variant='h5' sx={{mb:2}}>
                    please login to view your cart
                </Typography>
                <Button component={Link} to="/login">
                Login
                </Button>
            </Box>
        )
    }
    if (isPending){
       return <CircularProgress />
    }
    if (isError){
        return <Alert severity='error'>Faild to load cart items.</Alert>
    }
    if (data.items.length === 0){
        return (
            <Box>
                <Typography>
                    your cart is empty. <Button component={Link} to="/products">shop now</Button>
                </Typography>
            </Box>
        )
    }
  const handleClearCart = () => {
  clearCart(undefined, {
    onSuccess: () => {
      toast.success("Cart cleared successfully!");
    },
    onError: () => {
      toast.error("Failed to clear cart.");
    }
  });
};
return (
  <Box sx={{
    display: 'grid',
    gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
    gap: 4,
    mt: 4
  }}>
    <Box>
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 2
      }}>
        <Typography variant="h5">
          Shopping Cart
        </Typography>

        <Button
          color="error"
          startIcon={<ClearIcon />}
          onClick={handleClearCart}
          disabled={isClearPending}
        >
          Clear Cart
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
);
}
