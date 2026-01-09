// component
import {
  Drawer,
  Box,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useMediaQuery
} from "@mui/material";

//hook  & helper
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { useSidebar } from "../../contexts/SidebarContexts";
import { useTranslation } from "react-i18next";
import { DRAWER_WIDTH } from "../../helper/constant";

//icon
import HomeIcon from "@mui/icons-material/Home";
import PeopleIcon from "@mui/icons-material/People";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import BarChartIcon from '@mui/icons-material/BarChart';
import Divider from "@mui/material/Divider";
import AssignmentIcon from '@mui/icons-material/Assignment';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ReportIcon from '@mui/icons-material/Report';
import FaceIcon from '@mui/icons-material/Face';
import BusinessIcon from '@mui/icons-material/Business';
import ReportGmailerrorredIcon from "@mui/icons-material/ReportGmailerrorred";
import GavelIcon from "@mui/icons-material/Gavel";


export default function Sidebar() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const { open, setOpen } = useSidebar();
  const { t } = useTranslation();

  const closeOnMobile = () => {
    if (!isDesktop) setOpen(false);
  };


  return (
    <Drawer
      variant={isDesktop ? "permanent" : "temporary"}
      open={isDesktop ? true : open}
      onClose={() => setOpen(false)}
      sx={{
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          backgroundColor: "#0f172a",
          color: "#fff"
        }
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,

        }}
      >
        {t("app.title")}
      </Box>

      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography
          variant="caption"
          sx={{ color: "#94a3b8", fontWeight: 600 }}
        >
          {t("sidebar.management")}
        </Typography>
      </Box>

      <List dense>
        <ListItemButton component={Link} to="/" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <BarChartIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.statistics")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/vehicles" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <DirectionsCarIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.vehicles")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/users" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <PeopleIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.users")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/Organization" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <BusinessIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.organization")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/violations" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <ReportIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.check_violations")} />
        </ListItemButton>

      </List>

      <Divider sx={{ borderColor: "#334155", my: 1 }} />

      {/* ===== REQUESTS ===== */}
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography
          variant="caption"
          sx={{ color: "#94a3b8", fontWeight: 600 }}
        >
          {t("sidebar.citizenRequests")}
        </Typography>
      </Box>

      <List dense>
        <ListItemButton component={Link} to="/citizen/inspection-request" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <AssignmentIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.inspectionRequest")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/citizen/change-inspection" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <SwapHorizIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.changeInspection")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/citizen/change-owner" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <FaceIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.changeOwner")} />
        </ListItemButton>

        <ListItemButton component={Link} to="/citizen/violations" onClick={closeOnMobile}>
          <ListItemIcon sx={{ color: "#fff" }}>
            <ReportIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.violations")} />
        </ListItemButton>

        <ListItemButton
          component={Link}
          to="/citizen/report-lost-vehicle"
          onClick={closeOnMobile}
        >
          <ListItemIcon sx={{ color: "#fff" }}>
            <ReportGmailerrorredIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.reportLostVehicle")} />
        </ListItemButton>

        <ListItemButton
          component={Link}
          to="/citizen/report-violation"
          onClick={closeOnMobile}
        >
          <ListItemIcon sx={{ color: "#fff" }}>
            <GavelIcon />
          </ListItemIcon>
          <ListItemText primary={t("menu.reportViolation")} />
        </ListItemButton>
      </List>

      <Divider sx={{ borderColor: "#334155", my: 1 }} />

      {/* ===== REQUEST - OFFICER ===== */}
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography
          variant="caption"
          sx={{ color: "#94a3b8", fontWeight: 600 }}
        >
          {t("sidebar.officerRequests")}
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "#334155", my: 1 }} />



    </Drawer>
  );
}
