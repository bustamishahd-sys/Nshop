import { Box, ListItemButton, ListItemText, Paper } from '@mui/material'
import List from '@mui/material/List'
import { Link, Outlet } from 'react-router'

export default function ProfileLayout() {
  return (
    <Box sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '250px 1fr' },
      gap: 3,
      p: 2
    }}>
      <Paper>
        <List>
          <ListItemButton component={Link} to="/profile">
            <ListItemText primary="Profile" />
          </ListItemButton>

          <ListItemButton component={Link} to="/profile/settings">
            <ListItemText primary="Settings" />
          </ListItemButton>

          <ListItemButton component={Link} to="/profile/orders">
            <ListItemText primary="Orders" />
          </ListItemButton>
        </List>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Outlet />
      </Paper>
    </Box>
  )
}