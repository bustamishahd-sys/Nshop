import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { NavLink, useNavigate } from "react-router";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import Avatar from "@mui/material/Avatar";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutIcon from "@mui/icons-material/Logout";
import Drawer from "@mui/material/Drawer";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/themeStore.js";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useLanguageStore } from "../store/languageStore";
import { useTranslation } from "react-i18next";
import useProfile from "../hooks/useProfile";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const { t, i18n } = useTranslation();

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const { data } = useProfile();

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

  const accountName = data?.fullName || t("nav.account");

  const handleSearch = () => {
    navigate(`/products?search=${encodeURIComponent(search)}`);
  };

  const navButtonStyle = {
    textTransform: "none",
    color: "text.secondary",
    fontWeight: 600,
    fontSize: "15px",
    borderRadius: 0,
    borderBottom: "2px solid transparent",
    px: 1.5,
    py: 1,

    "&:hover": {
      color: "primary.main",
      bgcolor: "transparent",
    },

    "&.active": {
      color: "primary.main",
      borderBottomColor: "primary.main",
    },
  };

  const iconButtonStyle = {
    color: "text.primary",
    width: 40,
    height: 40,
    flexShrink: 0,

    "&:hover": {
      bgcolor: "action.hover",
      color: "primary.main",
    },
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          bgcolor: "background.paper",
          color: "text.primary",
          backgroundImage: "none",
          boxShadow: "none",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              gap: { xs: 1, md: 2 },
              minHeight: { xs: 64, md: 80 },
            }}
          >
            {/* Logo & Mobile Menu */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexShrink: 0,
              }}
            >
              <IconButton
                onClick={() => setOpen(true)}
                sx={{
                  ...iconButtonStyle,
                  display: { xs: "flex", md: "none" },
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
                  fontWeight: 800,
                  fontSize: { xs: "20px", md: "26px" },
                  letterSpacing: "1px",
                  textDecoration: "none",
                  flexShrink: 0,
                }}
              >
                NEXORA
              </Typography>
            </Box>

            {/* Navigation Links */}

            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 1,
                marginInlineStart: { md: 1, lg: 3 },
                flexShrink: 0,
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

            {/* Search Bar */}

            <TextField
              size="small"
              placeholder={t("nav.search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <IconButton
                        onClick={handleSearch}
                        size="small"
                        aria-label={t("nav.search")}
                        sx={{ color: "text.secondary" }}
                      >
                        <SearchIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                display: { xs: "none", md: "flex" },
                flex: 1,
                minWidth: 0,
                maxWidth: 480,
                mx: "auto",

                "& .MuiOutlinedInput-root": {
                  bgcolor: "action.hover",
                  borderRadius: 2,
                  height: 44,

                  "& fieldset": {
                    borderColor: "transparent",
                  },

                  "&:hover fieldset": {
                    borderColor: "divider",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "primary.main",
                    borderWidth: 1,
                  },
                },

                "& .MuiInputBase-input": {
                  fontSize: "14px",
                },
              }}
            />

            <Box sx={{ flexGrow: 1 }} />

            {/* Navbar Actions */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: { xs: 0, md: 1 },
                flexShrink: 0,
              }}
            >
              {/* Theme */}

              <IconButton
                onClick={toggleMode}
                sx={iconButtonStyle}
                aria-label={t("nav.toggleTheme")}
              >
                {mode === "light" ? (
                  <DarkModeIcon sx={{ fontSize: 21 }} />
                ) : (
                  <LightModeIcon sx={{ fontSize: 21 }} />
                )}
              </IconButton>

              {/* Language */}

              <Button
                onClick={handleLanguageChange}
                sx={{
                  color: "text.primary",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "14px",
                  minWidth: 0,
                  px: { xs: 0.5, md: 1.5 },
                  whiteSpace: "nowrap",

                  "&:hover": {
                    color: "primary.main",
                    bgcolor: "action.hover",
                  },
                }}
                aria-label={t("nav.toggleLanguage")}
              >
                {t("nav.switchLanguage")}
              </Button>

              {/* Shopping Cart */}

              <IconButton
                component={NavLink}
                to="/Cart"
                sx={iconButtonStyle}
                aria-label={t("nav.shoppingCart")}
              >
                <Badge color="primary">
                  <ShoppingBagOutlinedIcon
                    sx={{ fontSize: 23 }}
                  />
                </Badge>
              </IconButton>

              {/* Account */}

              {token ? (
                <Box
                  sx={{
                    display: { xs: "none", md: "flex" },
                    alignItems: "center",
                    gap: 1,
                    marginInlineStart: 1,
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
                      borderRadius: 2,
                      px: 1,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 34,
                        height: 34,
                        bgcolor: "secondary.main",
                        color: "primary.main",
                        fontSize: "15px",
                        fontWeight: 700,
                      }}
                    >
                      {accountName.charAt(0).toUpperCase()}
                    </Avatar>

                    <Typography
                      noWrap
                      sx={{
                        fontSize: "14px",
                        fontWeight: 600,
                        maxWidth: 120,
                        display: { xs: "none", lg: "block" },
                      }}
                    >
                      {accountName}
                    </Typography>
                  </Button>

                  <IconButton
                    onClick={handleLogout}
                    aria-label={t("nav.logout")}
                    title={t("nav.logout")}
                    sx={{
                      ...iconButtonStyle,
                      color: "primary.main",
                    }}
                  >
                    <LogoutIcon sx={{ fontSize: 21 }} />
                  </IconButton>
                </Box>
              ) : (
                <Button
                  component={NavLink}
                  to="/login"
                  variant="contained"
                  disableElevation
                  sx={{
                    textTransform: "none",
                    fontSize: "14px",
                    fontWeight: 600,
                    px: 3,
                    py: 1,
                    borderRadius: 2,
                    whiteSpace: "nowrap",
                    marginInlineStart: 1,
                    display: { xs: "none", md: "flex" },
                  }}
                >
                  {t("nav.login")}
                </Button>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}

      <Drawer
        anchor={i18n.dir() === "rtl" ? "right" : "left"}
        open={open}
        onClose={closeDrawer}
      >
        <Box
          sx={{
            width: 270,
            p: 3,
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          <Typography
            component={NavLink}
            to="/"
            onClick={closeDrawer}
            variant="h6"
            sx={{
              color: "primary.main",
              fontWeight: 800,
              fontSize: "26px",
              letterSpacing: "1px",
              textDecoration: "none",
              mb: 2,
            }}
          >
            NEXORA
          </Typography>

          {/* Mobile Search */}

          <TextField
            fullWidth
            size="small"
            placeholder={t("nav.search")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
                closeDrawer();
              }
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconButton
                      size="small"
                      aria-label={t("nav.search")}
                      onClick={() => {
                        handleSearch();
                        closeDrawer();
                      }}
                    >
                      <SearchIcon sx={{ fontSize: 20 }} />
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                bgcolor: "action.hover",
                borderRadius: 2,
              },
            }}
          />

          <Button
            component={NavLink}
            to="/"
            end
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
                    width: 34,
                    height: 34,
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
              variant="contained"
              disableElevation
              fullWidth
              sx={{
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
                py: 1.2,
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