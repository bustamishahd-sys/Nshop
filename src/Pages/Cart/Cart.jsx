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
import Grid from '@mui/material/Grid';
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
 <Box sx={{gridTemplateColumns:'2fr 1fr',display:'grid',gap:4,mt:4}}>
    <Box sx={{flex:'1 1 60%',mr:2}}>
        {data.items.map((item)=>(
            <CartItem key={item.id} item={item} />
        ))}
    </Box>
       <Box>
      <CartSummary totalPrice={data.cartTotal} />
    </Box>
    </Box>
);
}
