import * as React from "react";
import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { useNavigate, useLocation } from "react-router-dom";

const navRoutes = [
  { label: "Movies", path: "/" },
  { label: "Add Movie", path: "/add" },
  { label: "About", path: "/about" },
];

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentIndex = navRoutes.findIndex((route) =>
    route.path === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(route.path)
  );

  const value = currentIndex !== -1 ? currentIndex : 0;

  return (
    <Box sx={{ width: "100%" }}>
      <BottomNavigation
        showLabels
        value={value}
        onChange={(event, newValue) => {
          navigate(navRoutes[newValue].path);
        }}
      >
        {navRoutes.map((route) => (
          <BottomNavigationAction  key={route.path} label={route.label} />
        ))}
      </BottomNavigation>
    </Box>
  );
}