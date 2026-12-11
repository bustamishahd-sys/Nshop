import useProfile from '../../hooks/useProfile'
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Paper
} from '@mui/material'

export default function ProfileOrders() {

  const { data, isPending, isError } = useProfile();

  if (isPending) return <CircularProgress />;

  if (isError) return <Alert severity="error">Error</Alert>;

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        My Orders
      </Typography>

      <Typography sx={{ mb: 3 }}>
        Total Orders: {data.orders.length}
      </Typography>

      {data.orders.map((order) => (
        <Paper key={order.id} sx={{ p: 3, mb: 2 }}>

          <Typography variant="h6">
            Order #{order.id}
          </Typography>

          <Typography>
            Amount: {order.amountPaid}
          </Typography>

          <Typography>
            Payment Status: {order.paymentStatus || 'Unknown'}
          </Typography>

          <Typography>
            Status: {order.status}
          </Typography>

          <Typography>
            Date: {new Date(order.orderDate).toLocaleDateString()}
          </Typography>

        </Paper>
      ))}
    </Box>
  )
}