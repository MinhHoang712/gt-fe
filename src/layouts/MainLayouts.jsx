import { Box, Snackbar, Alert } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar/Sidebar"
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { DRAWER_WIDTH } from "../helper/constant";
import { useTheme } from "@mui/material/styles";
import { useState } from "react";

export default function MainLayout() {
  const theme = useTheme();
  const [toast, setToast] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showToast = (severity, message) => {
    setToast({
      open: true,
      severity,
      message,
    });
  };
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
            <Outlet context={{ showToast }} />

            <Snackbar
              open={toast.open}
              autoHideDuration={3000}
              onClose={() => setToast({ ...toast, open: false })}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <Alert
                severity={toast.severity}
                variant="filled"
                onClose={() => setToast({ ...toast, open: false })}
              >
                {toast.message}
              </Alert>
            </Snackbar>
          </Box>

        </Box>

        <Footer />
      </Box>

    </Box>
  );
}
