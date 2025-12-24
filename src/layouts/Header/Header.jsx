import {
    AppBar,
    Toolbar,
    IconButton,
    Box,
    InputBase,
    Avatar,
    Typography,
    Button
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { useSidebar } from "../../contexts/SidebarContexts";
import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { DRAWER_WIDTH }  from "../../helper/constant";

export default function Header() {
    const { setOpen } = useSidebar();
    const { t, i18n } = useTranslation();
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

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

                    <Typography fontSize={14}>{t("header.account")}</Typography>
                    <Avatar sx={{ width: 32, height: 32 }}>A</Avatar>
                </Box>
            </Toolbar>
        </AppBar>
    );
}
