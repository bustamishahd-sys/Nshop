
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { Link } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../../validations/authSchema";

import { useState } from "react";
import axios from "axios";
import { useAuthStore } from "../../store/useAuthStore";

export default function Login() {
  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    setServerError(null);

    try {
      const response = await axios.post(
        "https://knowledgeshop.runasp.net/api/auth/Account/Login",
        data
      );

      const result = response.data?.response ?? response.data;

      // Get access token
      const token = result?.accessToken;

      // Get username from API response
      const userName =
        result?.userName ??
        result?.fullName ??
        result?.name ??
        result?.user?.userName ??
        result?.user?.fullName ??
        result?.user?.name ??
        "";

      if (!token) {
        setServerError(
          "Access token not found in server response."
        );
        return;
      }

      // Save token and username in Zustand
      login(token, userName);

      // Navigate to home
      navigate("/", { replace: true });

    } catch (error) {
      console.error("Login error:", error.response?.status);

      const apiErrors = error.response?.data?.errors;

      const message =
        (Array.isArray(apiErrors) ? apiErrors[0] : null) ||
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";

      setServerError(
        typeof message === "string"
          ? message
          : "Login failed. Please try again."
      );
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          bgcolor: "white",
          p: { xs: 3, sm: 4 },
          borderRadius: 2,
          boxShadow: 3,
          mt: 8,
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
          Sign In to NEXORA
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mb: 3,
          }}
        >
          Welcome back! Enter your university or personal email
          to access your account.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {/* Email */}
          <Box sx={{ mb: 2 }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                mb: 1,
              }}
            >
              Email Address
            </Typography>

            <TextField
              placeholder="dana@example.com"
              fullWidth
              size="small"
              type="email"
              autoComplete="email"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Box>

          {/* Password */}
          <Box sx={{ mb: 2 }}>
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: 14,
                mb: 1,
              }}
            >
              Password
            </Typography>

            <TextField
              type="password"
              placeholder="Enter your password"
              fullWidth
              size="small"
              autoComplete="current-password"
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
          </Box>

          {/* Server Error */}
          {serverError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {serverError}
            </Alert>
          )}

          {/* Forgot Password */}
          <Box sx={{ mb: 2 }}>
            <Link
              component={RouterLink}
              to="/forgot-password"
              underline="hover"
            >
              Forgot Password?
            </Link>
          </Box>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={isSubmitting}
            sx={{
              mt: 2,
              py: 1.2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {isSubmitting ? (
              <>
                <CircularProgress
                  size={20}
                  color="inherit"
                  sx={{ mr: 1 }}
                />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>

          {/* Register */}
          <Typography
            variant="body2"
            sx={{
              mt: 2,
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            Don't have an account?{" "}
            <Link component={RouterLink} to="/register">
              Sign Up
            </Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}
