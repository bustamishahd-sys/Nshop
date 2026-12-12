import { useState } from "react";
import useCart from "../../hooks/useCart";
import useCheckout from "../../hooks/useCheckout";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

import {
  Box,
  Paper,
  Typography,
  Container,
  CircularProgress,
  Alert,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button
} from "@mui/material";

export default function Checkout() {

  const { t } = useTranslation();

  const { data, isPending, isError } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("Visa");

  const {
    mutate: checkout,
    isPending: isPlacingOrder
  } = useCheckout();

  const handlePlaceOrder = () => {
    checkout(paymentMethod, {

      onSuccess: (data) => {

        if (paymentMethod === "Visa") {
          window.location.href = data.url;
          return;
        }

        toast.success(t("checkout.success"));
      },

      onError: (error) => {
        console.log("Full Error:", error);
        console.log("Status:", error.response?.status);
        console.log("Response:", error.response?.data);

        toast.error(t("checkout.error"));
      }

    });
  };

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

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>

      <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
        {t("checkout.title")}
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexDirection: { xs: "column", md: "row" }
        }}
      >

        <Paper sx={{ p: 3, flex: 1 }}>

          <Typography variant="h5" sx={{ mb: 2 }}>
            {t("checkout.orderSummary")}
          </Typography>

          {data?.items?.map((item) => (

            <Box
              key={item.productId}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mb: 2
              }}
            >

              <Typography>
                {item.name} × {item.count}
              </Typography>

              <Typography>
                ${item.totalPrice}
              </Typography>

            </Box>

          ))}

        </Paper>

        <Paper sx={{ p: 3, flex: 1 }}>

          <FormControl component="fieldset">

            <FormLabel component="legend">
              {t("checkout.paymentMethod")}
            </FormLabel>

            <RadioGroup
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            >

              <FormControlLabel
                value="Cash"
                control={<Radio />}
                label={t("checkout.cash")}
              />

              <FormControlLabel
                value="Visa"
                control={<Radio />}
                label={t("checkout.visa")}
              />

            </RadioGroup>

          </FormControl>

          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 3 }}
            onClick={handlePlaceOrder}
            disabled={isPlacingOrder}
          >
            {isPlacingOrder
              ? t("checkout.processing")
              : t("checkout.placeOrder")}
          </Button>

        </Paper>

      </Box>

    </Container>
  );
}