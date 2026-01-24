import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar/Sidebar"
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { DRAWER_WIDTH } from "../helper/constant";
import { useTheme } from "@mui/material/styles";

export default function MainLayout() {
  const theme = useTheme();

  return (
    <Box sx={{ display: "flex" }}>
      <Sidebar />

      <Box
        sx={{
          ml: {
            md: DRAWER_WIDTH.md,
            lg: DRAWER_WIDTH.lg
          },
          width: "100%",
          backgroundColor: "#f1f5f9"
        }}
      >
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Header />

          <Box sx={theme.mixins.toolbar} />

          <Box component="main" sx={{ p: 2, flex: 1, overflow: "hidden" }}>
            <Outlet />
          </Box>

        </Box>

        <Footer />
      </Box>

    </Box>
  );
}
 