import useProfile from '../../hooks/useProfile'
import { Box, Typography, CircularProgress, Alert, Grid } from '@mui/material'
import { useTranslation } from 'react-i18next'

export default function ProfileInfo() {

  const { t } = useTranslation();

  const { data, isPending, isError } = useProfile();

  if (isPending) return <CircularProgress />;

  if (isError) return (
    <Alert severity="error">
      {t("profile.error")}
    </Alert>
  );

  return (
    <Box>

      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
        {t("profile.personalDetails")}
      </Typography>

      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {t("profile.fullName")}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              {data.fullName}
            </Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {t("profile.email")}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              {data.email}
            </Typography>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={{ bgcolor: 'background.default', p: 2, borderRadius: 2 }}>
            <Typography variant="body2" color="text.secondary">
              {t("profile.mobilePhone")}
            </Typography>

            <Typography sx={{ mt: 1 }}>
              {data.phoneNumber}
            </Typography>
          </Box>
        </Grid>

      </Grid>

    </Box>
  )
}