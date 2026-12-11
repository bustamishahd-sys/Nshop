import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { NavLink, useNavigate } from "react-router";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import Avatar from "@mui/material/Avatar";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import Drawer from "@mui/material/Drawer";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/themestore";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useLanguageStore } from "../store/languageStore";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const token = useAuthStore((state) => state.token);
  const userName = useAuthStore((state) => state.userName);
  const logout = useAuthStore((state) => state.logout);

  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);

  const toggleLanguage = useLanguageStore(
    (state) => state.toggleLanguage
  );

  const handleLanguageChange = () => {
    toggleLanguage();
    i18n.changeLanguage(useLanguageStore.getState().language);
  };

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  const closeDrawer = () => setOpen(false);

  const accountName = userName || t("nav.account");

  const navButtonStyle = {
    textTransform: "none",
    color: "text.primary",
    fontWeight: 600,
    fontSize: "14px",
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          backgroundImage: "none",
          boxShadow: 1,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar sx={{ gap: 1 }}>

            {/* Logo and Mobile Menu */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <IconButton
                onClick={() => setOpen(true)}
                sx={{
                  display: { xs: "flex", md: "none" },
                  color: "text.primary",
                }}
                aria-label={t("nav.openMenu")}
              >
                <MenuIcon />
              </IconButton>

              <Typography
                component={NavLink}
                to="/"
                variant="h6"
                sx={{
                  color: "primary.main",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                NEXORA
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 1,
                ml: 3,
              }}
            >
              <Button
                component={NavLink}
                to="/"
                end
                sx={navButtonStyle}
              >
                {t("nav.home")}
              </Button>

              <Button
                component={NavLink}
                to="/products"
                sx={navButtonStyle}
              >
                {t("nav.shop")}
              </Button>
            </Box>

            {/* Search */}
            <TextField
              size="small"
              placeholder={t("nav.search")}
              sx={{
                display: { xs: "none", md: "flex" },
                flexGrow: 1,
                ml: 3,
                "& .MuiOutlinedInput-root": {
                  bgcolor: "primary.light",
                  borderRadius: 2,
                },
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />

            {/* Dark Mode / Light Mode */}
            <IconButton
              onClick={toggleMode}
              sx={{
                color: "inherit",
              }}
              aria-label={t("nav.toggleTheme")}
            >
              {mode === "light" ? (
                <DarkModeIcon />
              ) : (
                <LightModeIcon />
              )}
            </IconButton>

            {/* Language Toggle */}
            <Button
              onClick={handleLanguageChange}
              sx={{
                color: "inherit",
                textTransform: "none",
              }}
              aria-label={t("nav.toggleLanguage")}
            >
              {t("nav.switchLanguage")}
            </Button>

            <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

            {/* Shopping Cart */}
            <IconButton
              component={NavLink}
              to="/Cart"
              sx={{
                ml: { xs: 0, md: 2 },
                color: "text.primary",
              }}
              aria-label={t("nav.shoppingCart")}
            >
              <Badge color="primary">
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>

            {/* Desktop Authentication */}
            {token ? (
              <Box
                sx={{
                  display: { xs: "none", md: "flex" },
                  alignItems: "center",
                  gap: 1,
                  ml: 2,
                }}
              >
                <Button
                  component={NavLink}
                  to="/profile"
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    textTransform: "none",
                    color: "text.primary",
                    fontWeight: 600,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 30,
                      height: 30,
                      bgcolor: "secondary.main",
                      color: "primary.main",
                      fontSize: "14px",
                    }}
                  >
                    {accountName.charAt(0).toUpperCase()}
                  </Avatar>

                  <Typography
                    sx={{
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {accountName}
                  </Typography>
                </Button>

                <Button
                  onClick={handleLogout}
                  startIcon={<LogoutIcon />}
                  sx={{
                    textTransform: "none",
                    color: "primary.main",
                    fontSize: "14px",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  {t("nav.logout")}
                </Button>
              </Box>
            ) : (
              <Button
                component={NavLink}
                to="/login"
                sx={{
                  textTransform: "none",
                  color: "primary.main",
                  fontSize: "14px",
                  fontWeight: 600,
                  ml: 2,
                  whiteSpace: "nowrap",
                  display: { xs: "none", md: "flex" },
                }}
              >
                {t("nav.login")}
              </Button>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={open}
        onClose={closeDrawer}
      >
        <Box
          sx={{
            width: 250,
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "primary.main",
              fontWeight: "bold",
              mb: 3,
            }}
          >
            NEXORA
          </Typography>

          <Button
            component={NavLink}
            to="/"
            onClick={closeDrawer}
            fullWidth
            sx={{
              ...navButtonStyle,
              justifyContent: "flex-start",
            }}
          >
            {t("nav.home")}
          </Button>

          <Button
            component={NavLink}
            to="/products"
            onClick={closeDrawer}
            fullWidth
            sx={{
              ...navButtonStyle,
              justifyContent: "flex-start",
            }}
          >
            {t("nav.shop")}
          </Button>

          {token ? (
            <>
              <Button
                component={NavLink}
                to="/profile"
                onClick={closeDrawer}
                fullWidth
                sx={{
                  ...navButtonStyle,
                  justifyContent: "flex-start",
                  mt: 2,
                  gap: 1,
                }}
              >
                <Avatar
                  sx={{
                    width: 30,
                    height: 30,
                    bgcolor: "secondary.main",
                    color: "primary.main",
                    fontSize: "14px",
                  }}
                >
                  {accountName.charAt(0).toUpperCase()}
                </Avatar>

                {accountName}
              </Button>

              <Button
                onClick={handleLogout}
                startIcon={<LogoutIcon />}
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "none",
                  color: "primary.main",
                  mt: 1,
                }}
              >
                {t("nav.logout")}
              </Button>
            </>
          ) : (
            <Button
              component={NavLink}
              to="/login"
              onClick={closeDrawer}
              fullWidth
              sx={{
                justifyContent: "flex-start",
                textTransform: "none",
                color: "primary.main",
                mt: 2,
              }}
            >
              {t("nav.login")}
            </Button>
          )}
        </Box>
      </Drawer>
    </>
  );
}