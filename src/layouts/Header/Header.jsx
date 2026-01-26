import {
    AppBar,
    Toolbar,
    IconButton,
    Box,
    InputBase,
    Avatar,
    Typography,
    Button,
    Tooltip,
    Menu,
    MenuItem,
    ListItemIcon,
    Divider,
    Dialog,
    DialogTitle,
    DialogContent, Grid, TextField, DialogActions,
    Table, TableContainer, TableBody, TableHead, TableFooter, TablePagination, TableRow, Card, TableCell
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { useSidebar } from "../../contexts/SidebarContexts";
import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { DRAWER_WIDTH } from "../../helper/constant";
import { useState } from "react";


import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import LogoutIcon from "@mui/icons-material/Logout";

function AdminOfficerView() {
    const { t, i18n } = useTranslation();

    return (
        <Grid container spacing={2} mt={1}>
            <Grid item xs={12} md={6}>
                <TextField label="Họ tên" value="Nguyễn Văn A" fullWidth size="small" disabled />
            </Grid>
            <Grid item xs={12} md={6}>
                <TextField label="CCCD" value="012345678912" fullWidth size="small" disabled />
            </Grid>
            <Grid item xs={12} md={6}>
                <TextField label="SĐT" value="0901234567" fullWidth size="small" disabled />
            </Grid>
            <Grid item xs={12} md={6}>
                <TextField label="Vai trò" value="Officer" fullWidth size="small" disabled />
            </Grid>
            <Grid item xs={12}>
                <TextField label="Đơn vị" value="Cục Đăng Kiểm Hà Nội" fullWidth size="small" disabled />
            </Grid>
        </Grid>
    );
}

function UserAccountView() {
    const { t, i18n } = useTranslation();

    const [edit, setEdit] = useState({
        name: "Nguyễn Văn A",
        phone: "0901234567",
    });

    
    return (
        <>
            {/* ===== BASIC INFO (EDITABLE) ===== */}
            <Typography fontWeight={600} mb={1}>
                {t("account.basicInfo")}
            </Typography>

            <Grid container spacing={2} mb={3}>
                <Grid item xs={12} md={6}>
                    <TextField
                        label={t("account.name")}
                        value={edit.name}
                        onChange={(e) => setEdit({ ...edit, name: e.target.value })}
                        fullWidth
                        size="small"
                    />
                </Grid>

                <Grid item xs={12} md={6}>
                    <TextField
                        label={t("account.identity")}
                        value={edit.identity}
                        onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
                        fullWidth
                        size="small"
                    />
                </Grid>

                <Grid item xs={12} md={6}>
                    <TextField
                        label={t("account.phone")}
                        value={edit.phone}
                        onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
                        fullWidth
                        size="small"
                    />
                </Grid>

                <Grid item xs={12} md={6}>
                    <TextField
                        label={t("account.address")}
                        value={edit.address}
                        onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
                        fullWidth
                        size="small"
                    />
                </Grid>

                <Grid item xs={12} md={6}>
                    <TextField
                        label={t("account.birthday")}
                        value={edit.birthday}
                        onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
                        fullWidth
                        size="small"
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <TextField
                        label={t("account.status")}
                        value={edit.status}
                        onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
                        fullWidth
                        size="small"
                    />
                </Grid>
            </Grid>

            {/* ===== VEHICLES TABLE ===== */}
            <Typography fontWeight={600} mb={1}>
                {t("vehicle.list")}
            </Typography>

            <TableContainer sx={{ mb: 3 }}>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>{t("vehicle.plate")}</TableCell>
                            <TableCell>{t("vehicle.brand")}</TableCell>
                            <TableCell>{t("vehicle.type")}</TableCell>
                            <TableCell>{t("vehicle.inspectionExpiry")}</TableCell>
                            <TableCell>{t("vehicle.status")}</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {edit?.vehicles?.map((item, idx) => (
                            <TableRow key={idx} >
                                <TableCell>{item.plate}</TableCell>
                                <TableCell>{item.brand}</TableCell>
                                <TableCell>{item.type}</TableCell>
                                <TableCell>{item.inspectionExpiry}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={t(`inspection.results.${item.result}`)}
                                        color={item.result === "pass" ? "success" : "error"}
                                        size="small"
                                    />
                                </TableCell>
                            </TableRow>

                        ))}

                    </TableBody>
                </Table>
            </TableContainer >

            {/* ===== VIOLATION HISTORY ===== */}
            < Typography fontWeight={600} mb={1} >
                {t("violation.history")}
            </Typography >

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>{t("vehicle.plate")}</TableCell>
                            <TableCell>{t("violation.dateTime")}</TableCell>
                            <TableCell>{t("violation.behavior")}</TableCell>
                            <TableCell>{t("violation.vehicleType")}</TableCell>
                            <TableCell>{t("violation.location")}</TableCell>
                            <TableCell>{t("violation.fine")}</TableCell>
                            <TableCell>{t("violation.status")}</TableCell>

                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {edit?.violations?.map((item, idx) => (
                            <TableRow key={idx} >
                                <TableCell>{item.plate}</TableCell>
                                <TableCell>{item.dateTime}</TableCell>
                                <TableCell>{item.behavior}</TableCell>
                                <TableCell>{item.vehicleType}</TableCell>
                                <TableCell>{item.location}</TableCell>
                                <TableCell>{item.fine}</TableCell>
                                <TableCell>{item.status}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={t(`inspection.results.${item.result}`)}
                                        color={item.result === "pass" ? "success" : "error"}
                                        size="small"
                                    />
                                </TableCell>
                            </TableRow>

                        ))}

                    </TableBody>
                </Table>
            </TableContainer>

            {/* ===== ACTION ===== */}
            <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
                <Button variant="contained">
                    {t("common.save")}
                </Button>
            </Box>
        </>
    );
}


export default function Header() {
    const { setOpen } = useSidebar();
    const { t, i18n } = useTranslation();
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
    const [openAccount, setOpenAccount] = useState(false);
    const userRole = "user"; // "admin" | "officer" | "user"


    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);

    const handleOpenMenu = (e) => {
        setAnchorEl(e.currentTarget);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
    };
    return (
        <AppBar
            position="fixed"
            sx={{
                backgroundColor: "#1e3a8a",
                ml: {
                    md: DRAWER_WIDTH.md,
                    lg: DRAWER_WIDTH.lg
                },
                width: {
                    md: `calc(100% - ${DRAWER_WIDTH.md})`,
                    lg: `calc(100% - ${DRAWER_WIDTH.lg})`
                }
            }}
        >
            <Toolbar
                sx={{
                    px: 2,
                    gap: 2,
                    display: 'flex'
                }}
            >
                {!isDesktop && (
                    <IconButton color="inherit" onClick={() => setOpen(true)}>
                        <MenuIcon />
                    </IconButton>
                )}

                {/* <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexGrow: 1,
                        maxWidth: {
                            xs: "100%",
                            sm: "60%",
                            md: "40%",
                            lg: "33%"
                        },
                        backgroundColor: "rgba(255,255,255,0.25)",
                        borderRadius: 1,
                        px: 1
                    }}
                >
                    <SearchIcon fontSize="small" />
                    <InputBase
                        placeholder={t("header.search")}
                        sx={{ fontSize: 14, width: "100%" }}
                    />
                </Box> */}

                <Box sx={{ ml: "auto", display: "flex", alignItems: "center", gap: 1 }}>
                    <Button
                        color="inherit"
                        size="small"
                        onClick={() =>
                            i18n.changeLanguage(i18n.language === "vi" ? "en" : "vi")
                        }
                    >
                        {i18n.language.toUpperCase()}
                    </Button>

                    <Tooltip title={t("header.accountTooltip")}>
                        <Avatar
                            sx={{ width: 32, height: 32, cursor: "pointer" }}
                            onClick={handleOpenMenu}
                        >
                            A
                        </Avatar>
                    </Tooltip>

                    <Menu
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleCloseMenu}
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                        }}
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                    >
                        <MenuItem onClick={() => {
                            handleCloseMenu();
                            setOpenAccount(true);
                            console.log("Go to account info");
                        }}>
                            <ListItemIcon>
                                <PersonIcon fontSize="small" />
                            </ListItemIcon>
                            {t("header.accountInfo")}
                        </MenuItem>

                        <MenuItem onClick={() => {
                            handleCloseMenu();
                            console.log("Change password");
                        }}>
                            <ListItemIcon>
                                <LockIcon fontSize="small" />
                            </ListItemIcon>
                            {t("header.changePassword")}
                        </MenuItem>

                        <Divider />

                        <MenuItem
                            onClick={() => {
                                handleCloseMenu();
                                console.log("Logout");
                            }}
                        >
                            <ListItemIcon>
                                <LogoutIcon fontSize="small" color="error" />
                            </ListItemIcon>
                            {t("header.logout")}
                        </MenuItem>
                    </Menu>

                    <Dialog
                        open={openAccount}
                        onClose={() => setOpenAccount(false)}
                        maxWidth="lg"
                        fullWidth
                    >
                        <DialogTitle>{t("header.accountInfo")}</DialogTitle>

                        <DialogContent>
                            {(userRole === "admin" || userRole === "officer") && (
                                <AdminOfficerView />
                            )}

                            {userRole === "user" && (
                                <UserAccountView />
                            )}
                        </DialogContent>

                        <DialogActions>
                            <Button onClick={() => setOpenAccount(false)}>
                                {t("common.close")}
                            </Button>
                        </DialogActions>
                    </Dialog>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
