import useProfile from '../../hooks/useProfile'
import { Box, Typography, CircularProgress, Alert } from '@mui/material'

export default function ProfileInfo() {
     const { data, isPending, isError } = useProfile();
       if (isPending) return <CircularProgress />;

  if (isError) return <Alert severity="error">Error loading profile</Alert>;

return (
    <Box>
      <Typography variant="h5" sx={{ mb: 3 }}>
        Personal Details
      </Typography>

      <Typography sx={{ mb: 2 }}>
        Full Name: {data.fullName}
      </Typography>

      <Typography sx={{ mb: 2 }}>
        Email: {data.email}
      </Typography>

      <Typography sx={{ mb: 2 }}>
       Mobile Phone: {data.phoneNumber}
      </Typography>
    </Box>
  )
}
