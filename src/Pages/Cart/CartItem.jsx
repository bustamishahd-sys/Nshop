import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import React from 'react'
import Typography from '@mui/material/Typography'

export default function CartItem({ item }) {
  return (
    <Paper sx={{p:2,mb:3,display:'flex',justifyContent:'space-between'}}>
        <Box>
       <Typography> {item.productName} </Typography>
       <Typography>${item.price} each</Typography>
        </Box>
        <Typography>Quantity: {item.quantity}</Typography>
        <Typography>Total: ${item.totalPrice}</Typography>
    </Paper>
  )
}
