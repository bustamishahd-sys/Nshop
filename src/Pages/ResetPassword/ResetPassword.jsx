
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";

import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";

import { resetPasswordSchema } from "../../validations/authSchema";

export default function ResetPassword() {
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
      setServerError(
        "Please return to Forgot Password and enter your email."
      );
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
        "Invalid code or password. Please try again.";

      setServerError(message);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          bgcolor: "white",
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
          mt: 8,
        }}
      >
        <Typography
          variant="h5"
          textAlign="center"
        >
          Reset Password
        </Typography>

        <Typography
          variant="body2"
          sx={{
            textAlign: "center",
            color: "text.secondary",
            mt: 2,
            mb: 3,
          }}
        >
          Enter the verification code sent to your email
          and choose a new password.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
        >
          <TextField
            label="Verification Code"
            placeholder="Enter your code"
            fullWidth
            size="small"
            sx={{ mb: 3 }}
            {...register("code")}
            error={!!errors.code}
            helperText={errors.code?.message}
          />

          <TextField
            label="New Password"
            type="password"
            placeholder="Enter your new password"
            fullWidth
            size="small"
            sx={{ mb: 3 }}
            {...register("newPassword")}
            error={!!errors.newPassword}
            helperText={errors.newPassword?.message}
          />

          <TextField
            label="Confirm Password"
            type="password"
            placeholder="Confirm your new password"
            fullWidth
            size="small"
            sx={{ mb: 3 }}
            {...register("confirmPassword")}
            error={!!errors.confirmPassword}
            helperText={errors.confirmPassword?.message}
          />

          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2 }}
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Resetting..."
              : "Reset Password"}
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
