import Typography  from '@mui/material/Typography'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { Link as RouterLink } from "react-router";
import { Link } from "@mui/material";
import { useForm } from 'react-hook-form';
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import { yupResolver } from "@hookform/resolvers/yup"
import { registerSchema } from '../../validations/authSchema';
import { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
  
export default function Register() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState(null);
  const {register,handleSubmit,formState: { errors,isSubmitting }} = useForm({
    resolver: yupResolver(registerSchema),mode: "onBlur",   defaultValues: {
    agreeToTerms: false
  }
  })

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
    <Box sx={{bgcolor: 'white', p: 4, borderRadius: 2, boxShadow: 3, mt: 8}}>
      
      <Typography component="h1" variant="h5" sx={{ textAlign: 'center', mb: 3 }}>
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
      <Box component={'form'} onSubmit={handleSubmit(onSubmit)}>
     
<Box sx={{ mb: 2 }}>
  <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}>
    Full Name
  </Typography>
  <TextField
    placeholder="e.g., Dana Levi"
    fullWidth
    size="small"
    {...register("fullName")}
    error={!!errors.fullName}
    helperText={errors.fullName?.message}
  />
</Box>

<Box sx={{ mb: 2 }}>
  <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}>
    User Name
  </Typography>
  <TextField
    placeholder="Enter your username"
    fullWidth
    size="small"
    {...register("userName")}
    error={!!errors.userName}
    helperText={errors.userName?.message}
  />
</Box>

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

<Box sx={{ mb: 2 }}>
  <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}>
    Phone Number
  </Typography>
  <TextField
    placeholder="Enter your phone number"
    fullWidth
    size="small"
    {...register("phoneNumber")}
    error={!!errors.phoneNumber}
    helperText={errors.phoneNumber?.message}
  />
</Box>

<Box sx={{ mb: 2 }}>
  <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}>
    Password
  </Typography>
  <TextField
    type="password"
    placeholder="Enter your password"
    fullWidth
    size="small"
    {...register("password")}
    error={!!errors.password}
    helperText={errors.password?.message}
  />
</Box>

<Box sx={{ mb: 2 }}>
  <Typography sx={{ fontWeight: 600, fontSize: 14, mb: 1 }}>
    Confirm Password
  </Typography>
  <TextField
    type="password"
    placeholder="Confirm your password"
    fullWidth
    size="small"
    {...register("confirmPassword")}
    error={!!errors.confirmPassword}
    helperText={errors.confirmPassword?.message}
  />
</Box>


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
    <Typography color="error" variant="caption">
      {errors.agreeToTerms.message}
    </Typography>
  )}
</Box>
{serverError && (
  <Typography color="error" sx={{ mt: 2 }}>
    {serverError}
  </Typography>
)}


      <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }} disabled={isSubmitting}>
        {isSubmitting ? 'Registering...' : 'Register'}
        </Button>
      <Typography variant="body2" sx={{ mt: 2, textAlign: 'center', color: 'text.secondary' }}
      >
        Already have an account? <Link component={RouterLink} to="/login">Sign in </Link>
      </Typography>
      </Box>
    </Box>

      </Container>
  )
}
