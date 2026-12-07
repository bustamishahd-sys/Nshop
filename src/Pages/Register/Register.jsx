import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { Link } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../../validations/authSchema";

import { useState } from "react";
import axios from "axios";

export default function Register() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: "onBlur",
    defaultValues: {
      agreeToTerms: false,
    },
  });

  const onSubmit = async (data) => {
    setServerError(null);

    try {
      const response = await axios.post(
        "https://knowledgeshop.runasp.net/api/auth/Account/Register",
        data
      );

      console.log(response.data);
      navigate("/login");

    } catch (error) {
      const message = error.response?.data?.errors?.[0];

      setServerError(
        message || "An error occurred during registration."
      );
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
          Create Your Account
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mb: 3,
          }}
        >
          Join NEXORA to explore products, track orders, and get
          campus student deals.
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          {/* Full Name */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Full Name
            </Typography>

            <TextField
              placeholder="e.g., Dana Levi"
              size="small"
              autoComplete="name"
              {...register("fullName")}
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
            />
          </Box>

          {/* User Name */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              User Name
            </Typography>

            <TextField
              placeholder="Enter your username"
              size="small"
              autoComplete="username"
              {...register("userName")}
              error={!!errors.userName}
              helperText={errors.userName?.message}
            />
          </Box>

          {/* Email */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Email Address
            </Typography>

            <TextField
              placeholder="dana@example.com"
              size="small"
              type="email"
              autoComplete="email"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          </Box>

          {/* Phone Number */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Phone Number
            </Typography>

            <TextField
              placeholder="Enter your phone number"
              size="small"
              type="tel"
              autoComplete="tel"
              {...register("phoneNumber")}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber?.message}
            />
          </Box>

          {/* Password */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Password
            </Typography>

            <TextField
              type="password"
              placeholder="Enter your password"
              size="small"
              autoComplete="new-password"
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
            />
          </Box>

          {/* Confirm Password */}
          <Box sx={{ mb: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
              Confirm Password
            </Typography>

            <TextField
              type="password"
              placeholder="Confirm your password"
              size="small"
              autoComplete="new-password"
              {...register("confirmPassword")}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
            />
          </Box>

          {/* Terms and Conditions */}
          <Box sx={{ mt: 2, mb: 2 }}>
            <FormControlLabel
              control={
                <Checkbox {...register("agreeToTerms")} />
              }
              label={
                <Typography variant="body2">
                  I agree to the Terms & Conditions and Privacy Policy
                </Typography>
              }
            />

            {errors.agreeToTerms && (
              <Typography
                color="error"
                variant="caption"
                sx={{ display: "block" }}
              >
                {errors.agreeToTerms.message}
              </Typography>
            )}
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
            disabled={isSubmitting}
            sx={{
              mt: 2,
              py: 1.2,
            }}
          >
            {isSubmitting ? (
              <>
                <CircularProgress
                  size={20}
                  color="inherit"
                  sx={{ mr: 1 }}
                />
                Registering...
              </>
            ) : (
              "Register"
            )}
          </Button>

          {/* Login Link */}
          <Typography
            variant="body2"
            sx={{
              mt: 2,
              textAlign: "center",
              color: "text.secondary",
            }}
          >
            Already have an account?{" "}
            <Link
              component={RouterLink}
              to="/login"
              color="primary.main"
            >
              Sign In
            </Link>
          </Typography>
        </Box>
      </Box>
    </Container>
  );
}