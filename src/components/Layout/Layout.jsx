import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import LogoutIcon from "@mui/icons-material/Logout";

import { useAuth } from "../../context/AuthContext";

const drawerWidth = 260;

const navItems = [
  {
    label: "Inicio",
    path: "/productos",
    icon: <DashboardRoundedIcon />,
  },
  {
    label: "Productos",
    path: "/productos",
    icon: <Inventory2OutlinedIcon />,
  },
  {
    label: "Categorías",
    path: "/categorias",
    icon: <CategoryOutlinedIcon />,
  },
];

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const { usuario, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const drawer = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#1F1F1F",
        color: "#fff",
      }}
    >
      {/* Logo */}

      <Box
        sx={{
          textAlign: "center",
          py: 4,
          borderBottom: "1px solid rgba(255,255,255,.08)",
        }}
      >
        <RestaurantIcon
          sx={{
            fontSize: 60,
            color: "#D62828",
          }}
        />

        <Typography
          variant="h5"
          fontWeight="700"
        >
          Mini Food Bite
        </Typography>

        <Typography
          variant="body2"
          sx={{
            opacity: .75,
            mt: .5,
          }}
        >
          Sistema Integral de Gestión
        </Typography>
      </Box>

      {/* Menú */}

      <List
        sx={{
          px: 2,
          py: 3,
          flex: 1,
        }}
      >
        {navItems.map((item) => {

          const selected = location.pathname.startsWith(item.path);

          return (

            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              sx={{
                borderRadius: 3,
                mb: 1,
                color: "#fff",
                transition: ".25s",

                "& .MuiListItemIcon-root": {
                  color: "#D62828",
                },

                "&:hover": {
                  background: "#D62828",
                  transform: "translateX(6px)",

                  "& .MuiListItemIcon-root": {
                    color: "#fff",
                  },
                },

                "&.Mui-selected": {
                  background: "#D62828",

                  "& .MuiListItemIcon-root": {
                    color: "#fff",
                  },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.label} />
            </ListItemButton>

          );

        })}
      </List>

      {/* Footer */}

      <Box
        sx={{
          pb: 3,
          textAlign: "center",
        }}
      >
        <Divider
          sx={{
            background: "rgba(255,255,255,.08)",
            mb: 2,
          }}
        />

        <Typography
          variant="caption"
          sx={{
            opacity: .65,
          }}
        >
          Mini Food Bite © 2026
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>

      {/* APP BAR */}

      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },

          background: "#fff",

          color: "#212529",

          borderBottom: "1px solid #E9ECEF",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <IconButton
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            sx={{
              display: { sm: "none" },
            }}
          >
            <MenuIcon />
          </IconButton>

          <Box>

            <Typography
              variant="h6"
              fontWeight="700"
            >
              🍔 Mini Food Bite
            </Typography>

            <Typography variant="body2">
              Panel Administrativo
            </Typography>

          </Box>

          <Box>

            <IconButton
              onClick={(e) => setAnchorEl(e.currentTarget)}
            >
              <Avatar
                sx={{
                  width: 42,
                  height: 42,
                  bgcolor: "#D62828",
                  color: "#fff",
                  fontWeight: 700,
                  boxShadow: 3,
                }}
              >
                {(usuario?.nombre || usuario?.email || "?")
                  .charAt(0)
                  .toUpperCase()}
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
            >
              <MenuItem disabled>

                {usuario?.nombre || usuario?.email}

                <Chip
                  label="Administrador"
                  color="error"
                  size="small"
                  sx={{
                    ml: 2,
                  }}
                />

              </MenuItem>

              <Divider />

              <MenuItem onClick={handleLogout}>

                <LogoutIcon
                  fontSize="small"
                  sx={{
                    mr: 1,
                  }}
                />

                Cerrar sesión

              </MenuItem>

            </Menu>

          </Box>

        </Toolbar>

      </AppBar>

      {/* DRAWER */}

      <Box
        component="nav"
        sx={{
          width: { sm: drawerWidth },
          flexShrink: { sm: 0 },
        }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: {
              xs: "block",
              sm: "none",
            },

            "& .MuiDrawer-paper": {
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>

        <Drawer
          variant="permanent"
          open
          sx={{
            display: {
              xs: "none",
              sm: "block",
            },

            "& .MuiDrawer-paper": {
              width: drawerWidth,
              border: "none",
            },
          }}
        >
          {drawer}
        </Drawer>

      </Box>

      {/* CONTENIDO */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,

          p: 4,

          width: {
            sm: `calc(100% - ${drawerWidth}px)`,
          },

          background: "#F8F9FA",

          backgroundImage:
            "linear-gradient(to bottom,#F8F9FA,#FFFFFF)",

          minHeight: "100vh",
        }}
      >
        <Toolbar />

        <Outlet />

      </Box>

    </Box>
  );
}