import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import "./i18n";
import { SidebarProvider } from './contexts/SidebarContexts.jsx';
import App from './App.jsx'
import { ThemeProvider, CssBaseline } from "@mui/material";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
     mode: "light",

    primary: {
      main: "#1565c0",   // xanh nhà nước
      light: "#5e92f3",
      dark: "#003c8f"
    },

    secondary: {
      main: "#546e7a"    // xám xanh
    },

    success: {
      main: "#2e7d32"    // đã xử lý
    },

    warning: {
      main: "#ed6c02"    // chờ xử lý
    },

    error: {
      main: "#c62828"    // vi phạm
    },

    info: {
      main: "#0288d1"
    },

    background: {
      default: "#f1f5f9", // nền tổng
      paper: "#ffffff"
    },

    text: {
      primary: "#1e293b",
      secondary: "#475569"
    }
  }
});


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <SidebarProvider>
        <App />
      </SidebarProvider>
    </ThemeProvider>
  </StrictMode>,
)
