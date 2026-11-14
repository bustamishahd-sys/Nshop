import useCart from '../../hooks/useCart';
import { useAuthStore } from '../../store/useAuthStore'
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Link } from 'react-router';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import CartItem from './CartItem';
export default function Cart() {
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
 return (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
      gap: 4,
      p: 3,
    }}
  >
    <Box>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Shopping Cart
      </Typography>

      {data.items.map((item, index) => (
        <CartItem
          key={item.id ?? index}
          item={item}
        />
      ))}
    </Box>
  </Box>
);
}
