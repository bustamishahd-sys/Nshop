import useProfile from '../../hooks/useProfile'
import { Box, Typography, CircularProgress, Alert, Paper, Grid, Chip, Divider} from '@mui/material'
import { useTranslation } from 'react-i18next'

export default function ProfileOrders() {

  const { t, i18n } = useTranslation();

  const { data, isPending, isError } = useProfile();

  if (isPending) return <CircularProgress />;

  if (isError) return (
    <Alert severity="error">
      {t("profile.error")}
    </Alert>
  );

  return (
    <Box>

      <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
        {t("profile.myOrders")}
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {t("profile.totalOrders")}: {data.orders.length}
      </Typography>

      {data.orders.map((order) => (

        <Paper key={order.id} variant="outlined" sx={{ p: 3, mb: 2 }}>

          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2
          }}>

            <Typography variant="h6">
              {t("profile.order")} #{order.id}
            </Typography>

            <Chip
              label={order.status}
              color="primary"
              size="small"
            />

          </Box>

          <Divider sx={{ mb: 2 }} />

          <Grid container spacing={2}>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                {t("profile.orderDate")}
              </Typography>

              <Typography sx={{ mt: 1 }}>
                {new Date(order.orderDate).toLocaleDateString(i18n.language)}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                {t("profile.totalAmount")}
              </Typography>

              <Typography sx={{ mt: 1, fontWeight: 'bold' }}>
                ${order.amountPaid}
              </Typography>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Typography variant="body2" color="text.secondary">
                {t("profile.paymentStatus")}
              </Typography>

              <Chip
                sx={{ mt: 1 }}
                label={order.paymentStatus || t("profile.unknown")}
                size="small"
                variant="outlined"
              />
            </Grid>

          </Grid>

        </Paper>
      ))}

    </Box>
  )
}