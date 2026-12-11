import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { useTranslation } from "react-i18next";

import { resetPasswordSchema } from "../../validations/authSchema";

export default function ResetPassword() {

  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(resetPasswordSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setServerError(null);

    if (!email) {
      setServerError(t("resetPassword.missingEmail"));
      return;
    }

    try {
      const response = await axios.patch(
        "https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword",
        {
          email: email,
          code: data.code,
          newPassword: data.newPassword,
        }
      );

      console.log("Success:", response.data);
      navigate("/login");

    } catch (error) {
      console.log("Error:", error.response?.data);

      const apiError = error.response?.data;

      const message =
        (typeof apiError?.errors?.[0] === "string" &&
          apiError.errors[0]) ||
        (typeof apiError?.message === "string" &&
          apiError.message) ||
        t("resetPassword.error");

      setServerError(message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          p: { xs: 3, sm: 4 },
          borderRadius: 2,
          boxShadow: 3,
          mt: 8,
          mb: 4,
        }}
      >
        <Typography
          component="h1"
          variant="h5"
          sx={{
            textAlign: "center",
            mb: 3,
            fontWeight: 700,
          }}
        >
          {t("resetPassword.title")}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            mb: 3,
          }}
        >
          {t("resetPassword.description")}
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {/* Verification Code */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              {t("resetPassword.code")}
            </Typography>

            <TextField
              placeholder={t("resetPassword.codePlaceholder")}
              size="small"
              autoComplete="one-time-code"
              {...register("code")}
              error={!!errors.code}
              helperText={errors.code?.message}
            />
          </Box>

          {/* New Password */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              {t("resetPassword.password")}
            </Typography>

            <TextField
              type="password"
              placeholder={t("resetPassword.passwordPlaceholder")}
              size="small"
              autoComplete="new-password"
              {...register("newPassword")}
              error={!!errors.newPassword}
              helperText={errors.newPassword?.message}
            />
          </Box>

          {/* Confirm Password */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              {t("resetPassword.confirmPassword")}
            </Typography>

            <TextField
              type="password"
              placeholder={t("resetPassword.confirmPasswordPlaceholder")}
              size="small"
              autoComplete="new-password"
              {...register("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
            />
          </Box>

          {/* Server Error */}
          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              mt: 2,
              py: 1.2,
            }}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <CircularProgress
                  size={20}
                  color="inherit"
                  sx={{ mr: 1 }}
                />
                {t("resetPassword.resetting")}
              </>
            ) : (
              t("resetPassword.submit")
            )}
          </Button>
        </Box>
      </Box>
    </Container>
  );
}