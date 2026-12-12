import { Box, ListItemButton, ListItemText, Paper, Avatar, Typography, Divider } from '@mui/material';
import List from '@mui/material/List';
import { NavLink, Outlet } from 'react-router';
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import SettingsIcon from '@mui/icons-material/Settings';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import useProfile from '../../hooks/useProfile';
import { useTranslation } from 'react-i18next';
export default function ProfileLayout() {
  const { t } = useTranslation();
  const { data } = useProfile();
  const linkStyle = {
    gap: 2,
    borderRadius: 1,
    mb: 1,
    '&.active': {
      bgcolor: 'primary.light',
      color: 'primary.main'
    }
  };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '250px 1fr' }, gap: 3, p: 2, alignItems: 'start' }}>

      <Paper sx={{ p: 2 }}>

        <Box sx={{ textAlign: 'center', py: 3 }}>

          <Avatar sx={{ width: 70, height: 70, mx: 'auto', mb: 2, bgcolor: 'primary.main' }}>
            <PermIdentityIcon fontSize="large" />
          </Avatar>

       <Typography fontWeight="bold">
       {data?.fullName}
       </Typography>
        </Box>

        <Divider />

        <List>

          <ListItemButton
            component={NavLink}
            to="/profile"
            end
            sx={linkStyle}
          >
            <PermIdentityIcon/>
            <ListItemText primary={t("profile.myInformation")} />
          </ListItemButton>

          <ListItemButton
            component={NavLink}
            to="/profile/orders"
            sx={linkStyle}
          >
            <ShoppingBagIcon />
          
           <ListItemText primary={t("profile.myOrders")} />
          </ListItemButton>

          <ListItemButton
            component={NavLink}
            to="/profile/settings"
            sx={linkStyle}
          >
            <SettingsIcon />
            <ListItemText primary={t("profile.settings")} />
          </ListItemButton>

        </List>

      </Paper>

      <Paper sx={{ p: 3 }}>
        <Outlet />
      </Paper>

    </Box>
  );
}