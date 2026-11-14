import Typography  from '@mui/material/Typography'
import Container from '@mui/material/Container'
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

export default function ForgotPassword() {
    const navigate = useNavigate();

  const [serverError, setServerError] = useState(null);
  const {register,handleSubmit,formState: { errors,isSubmitting }} = useForm({
    resolver: yupResolver(forgotPasswordSchema),
mode: "onBlur", 
  })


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
      "Something went wrong. Please try again.";

    setServerError(message);
  }
};

  return (
    <Container maxWidth="sm"> 
    <Box sx={{bgcolor: 'white', p: 4, borderRadius: 2, boxShadow: 3, mt: 8}}>
      
      <Typography component="h1" variant="h5" sx={{ textAlign: 'center', mb: 3 }}>
    Forgot Password?
      </Typography>
      <Typography
  variant="body2"
  sx={{
    color: "text.secondary",
    textAlign: "center",
    mb: 3,
  }}
>
Enter your email address and we'll send you a verification code.
</Typography>
<Box
  sx={{
    bgcolor: "#eaf0ff",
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
    Student Notice: If an account exists for this email,
    an OTP verification code will be sent.
  </Typography>
</Box>
      <Box component={'form'} onSubmit={handleSubmit(onSubmit)}>
<Box sx={{ mb: 2 }}>
  <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}>
    Email Address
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
  <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }} disabled={isSubmitting}>
       {isSubmitting ? 'Sending...' : 'Send Code'}
        </Button>
 <Typography
  variant="body2"
  sx={{ mt: 3, textAlign: "center" }}
>
  <Link component={RouterLink} to="/login">
    ← Back to Login
  </Link>
</Typography>
</Box>



    
      </Box>
      </Container>
  )
}
