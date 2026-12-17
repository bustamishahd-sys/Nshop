import useProfile from '../../hooks/useProfile';
import { Box, Typography, CircularProgress, Alert, Paper, Grid, Chip, Divider } from '@mui/material';

import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import { useTranslation } from 'react-i18next';

export default function ProfileOrders() {

  const { t, i18n } = useTranslation();
  const { data, isPending, isError } = useProfile();

  const orders = data?.orders ?? [];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending':
        return 'warning';

      case 'processing':
      case 'shipped':
        return 'info';

      case 'delivered':
      case 'completed':
      case 'paid':
        return 'success';

      case 'cancelled':
      case 'canceled':
      case 'failed':
      case 'unpaid':
        return 'error';

      default:
        return 'default';
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat(i18n.language, {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const labelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    color: 'text.secondary',
    fontSize: 13,
    mb: 1,
  };

  const chipStyle = {
    fontSize: 12,
    fontWeight: 600,
    borderRadius: 2,
    px: 0.5,
  };

  if (isPending) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Alert severity="error">
        {t("profile.error")}
      </Alert>
    );
  }

  return (
    <Box>

      {/* Page Header */}

      <Box sx={{ mb: 3 }}>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: 22, md: 26 },
            fontWeight: 700,
            color: 'text.primary',
            mb: 0.5,
          }}
        >
          {t("profile.myOrders")}
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ fontSize: 14 }}
        >
          {t("profile.totalOrders")}: {orders.length}
        </Typography>

      </Box>

      {/* Empty Orders */}

      {orders.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 6 }}>

          <ShoppingBagOutlinedIcon
            sx={{
              fontSize: 60,
              color: 'text.disabled',
              mb: 2,
            }}
          />

          <Typography color="text.secondary">
            {t("profile.noOrders", {
              defaultValue: i18n.language === 'ar'
                ? 'لا توجد طلبات حتى الآن'
                : 'No orders yet',
            })}
          </Typography>

        </Box>
      )}

      {/* Orders List */}

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >

        {orders.map((order) => (

          <Paper
            key={order.id}
            elevation={0}
            sx={{
              p: { xs: 2, md: 2.5 },
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              bgcolor: 'background.paper',
              backgroundImage: 'none',
              transition: 'border-color 0.2s ease',

              '&:hover': {
                borderColor: 'primary.main',
              },
            }}
          >

            {/* Order Header */}

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 1,
                mb: 2,
              }}
            >

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                }}
              >

                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: 'action.selected',
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ShoppingBagOutlinedIcon
                    sx={{ fontSize: 22 }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  {t("profile.order")} #{order.id}
                </Typography>

              </Box>

              <Chip
                label={order.status || t("profile.unknown")}
                color={getStatusColor(order.status)}
                variant="outlined"
                size="small"
                sx={chipStyle}
              />

            </Box>

            <Divider sx={{ mb: 2.5 }} />

            {/* Order Details */}

            <Grid container spacing={2}>

              {/* Order Date */}

              <Grid size={{ xs: 12, sm: 4 }}>

                <Box sx={labelStyle}>
                  <CalendarTodayOutlinedIcon
                    sx={{ fontSize: 17 }}
                  />

                  {t("profile.orderDate")}
                </Box>

                <Typography
                  sx={{
                    fontSize: 15,
                    fontWeight: 600,
                  }}
                >
                  {new Date(order.orderDate)
                    .toLocaleDateString(i18n.language)}
                </Typography>

              </Grid>

              {/* Total Amount */}

              <Grid size={{ xs: 12, sm: 4 }}>

                <Box sx={labelStyle}>
                  <PaymentsOutlinedIcon
                    sx={{ fontSize: 19 }}
                  />

                  {t("profile.totalAmount")}
                </Box>

                <Typography
                  color="primary.main"
                  sx={{
                    fontSize: 19,
                    fontWeight: 700,
                  }}
                >
                  {formatPrice(order.amountPaid)}
                </Typography>

              </Grid>

              {/* Payment Status */}

              <Grid size={{ xs: 12, sm: 4 }}>

                <Box sx={labelStyle}>
                  <CreditCardOutlinedIcon
                    sx={{ fontSize: 19 }}
                  />

                  {t("profile.paymentStatus")}
                </Box>

                <Chip
                  label={
                    order.paymentStatus || t("profile.unknown")
                  }
                  color={getStatusColor(order.paymentStatus)}
                  variant="outlined"
                  size="small"
                  sx={chipStyle}
                />

              </Grid>

            </Grid>

          </Paper>

        ))}

      </Box>

    </Box>
  );
}