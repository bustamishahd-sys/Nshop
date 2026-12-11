import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Link as RouterLink } from "react-router";
import { Link } from "@mui/material";
import { useForm } from 'react-hook-form';
import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { forgotPasswordSchema } from "../../validations/authSchema";
import { useNavigate } from "react-router";
import axios from "axios";
import { useTranslation } from "react-i18next";

export default function ForgotPassword() {

  const { t } = useTranslation();
  const navigate = useNavigate();

  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: yupResolver(forgotPasswordSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setServerError(null);

    try {
      const response = await axios.post(
        "https://knowledgeshop.runasp.net/api/auth/Account/SendCode",
        { email: data.email }
      );

      console.log("Server Response:", response.data);

      navigate("/reset-password", {
        state: { email: data.email }
      });

    } catch (error) {
      const message =
        error.response?.data?.errors?.[0] ||
        error.response?.data?.message ||
        t("forgotPassword.error");

      setServerError(message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
          mt: 8
        }}
      >

        <Typography
          component="h1"
          variant="h5"
          sx={{ textAlign: 'center', mb: 3 }}
        >
          {t("forgotPassword.title")}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mb: 3,
          }}
        >
          {t("forgotPassword.description")}
        </Typography>

        <Box
          sx={{
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "#263449"
                : "#eaf0ff",
            p: 2,
            borderRadius: 2,
            mb: 3
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center", fontSize: "12px" }}
          >
            {t("forgotPassword.notice")}
          </Typography>
        </Box>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
        >

          <Box sx={{ mb: 2 }}>
            <Typography
              sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}
            >
              {t("forgotPassword.email")}
            </Typography>

            <TextField
              placeholder="dana@example.com"
              fullWidth
              size="small"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Box>

          {serverError && (
            <Typography color="error" sx={{ mt: 2 }}>
              {serverError}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? t("forgotPassword.sending")
              : t("forgotPassword.submit")}
          </Button>

          <Typography
            variant="body2"
            sx={{ mt: 3, textAlign: "center" }}
          >
            <Link
              component={RouterLink}
              to="/login"
              color="primary.main"
            >
              {t("forgotPassword.backToLogin")}
            </Link>
          </Typography>

        </Box>
      </Box>
    </Container>
  );
}