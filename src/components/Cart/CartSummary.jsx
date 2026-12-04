import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
export default function CartSummary({ totalPrice }) {
  return (
   <Paper sx={{p:2,mb:3}}>
    <Typography variant='h6' sx={{mb:2}}>
        Cart Summary
    </Typography>
    <Divider  />
   <Box sx={{display:'flex',justifyContent:'space-between',mt:2}}>
    <Typography>
        Total price: ${totalPrice}
    </Typography>
    </Box>
    <Button variant='contained' color='primary' sx={{mt:2, width:'100%'}}>
        Checkout
    </Button>
   </Paper>
  )
}