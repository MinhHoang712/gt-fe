import {
    Grid,
    Card,
    CardContent,
    Typography,
    Box,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Chip,
    MenuItem,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import { useNavigate } from "react-router-dom";
import { useOutletContext } from "react-router-dom";

import { useTranslation } from "react-i18next";
import { useState } from "react";

/* ================= MOCK DATA ================= */
const mockViolations = [
    {
        id: 1,
        plate: "30A-12345",
        vehicleType: "car",
        date: "05/02/2025",
        behavior: "Vượt đèn đỏ",
        location: "Ngã tư Cầu Giấy",
        fine: 3000000,
        status: "unpaid",
    },
    {
        id: 2,
        plate: "30A-12345",
        vehicleType: "car",
        date: "12/03/2025",
        behavior: "Chạy quá tốc độ",
        location: "Cao tốc Pháp Vân",
        fine: 2500000,
        status: "paid",
    },
    {
        id: 3,
        plate: "29B-67890",
        vehicleType: "bike",
        date: "20/01/2025",
        behavior: "Không đội mũ bảo hiểm",
        location: "Đường Láng",
        fine: 400000,
        status: "paid",
    },
];

/* ================= COMPONENT ================= */
function Violations() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { showToast } = useOutletContext();

    const [vehicleTypeInput, setVehicleTypeInput] = useState("car");
    const [plateInput, setPlateInput] = useState("");

    const [vehicleTypeSearch, setVehicleTypeSearch] = useState("");
    const [plateSearch, setPlateSearch] = useState("");

    const [page, setPage] = useState(0);
    const rowsPerPage = 10;



    /* ===== FILTER LOGIC ===== */
    const handleSearch = () => {
        if (!plateInput.trim()) return;

        setVehicleTypeSearch(vehicleTypeInput);
        setPlateSearch(plateInput.trim());
        setPage(0);
    };

    const handleView = (id) => {
        navigate(`/violation/${id}`)
        console.log("View violation:", id);
    };

    const handleDelete = (id) => {
        console.log("Delete violation:", id);
        showToast("success", t("violation.deleteSuccess"));
    };

    const filteredData =
        vehicleTypeSearch && plateSearch
            ? mockViolations.filter(
                (v) =>
                    v.vehicleType === vehicleTypeSearch &&
                    v.plate.toLowerCase().includes(plateSearch.toLowerCase())
            )
            : [];



    return (
        <Grid container sx={{ width: "100%", height: "100%" }}>
            <Grid item xs={12} sx={{ width: "100%" }}>
                <Card sx={{ width: "100%", height: "100%" }}>
                    <CardContent
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            height: "100%",
                        }}
                    >
                        {/* ===== HEADER ===== */}
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                                gap: 2,
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                                <Typography fontWeight={600} variant="h6">
                                    {t("violation.title")}
                                </Typography>

                                <Chip
                                    label={t("violation.create")}
                                    color="success"
                                    clickable
                                    onClick={() => navigate("/violations/create")}
                                />
                            </Box>

                            <Box sx={{ display: "flex", gap: 2 }}>
                                <TextField
                                    size="small"
                                    select
                                    value={vehicleTypeInput}
                                    onChange={(e) => setVehicleTypeInput(e.target.value)}
                                >
                                    <MenuItem value="car">
                                        {t("vehicle.types.car")}
                                    </MenuItem>
                                    <MenuItem value="bike">
                                        {t("vehicle.types.bike")}
                                    </MenuItem>
                                </TextField>

                                <TextField
                                    size="small"
                                    placeholder="Nhập biển số xe"
                                    value={plateInput}
                                    onChange={(e) => {
                                        setPlateInput(e.target.value);
                                        setPage(0);
                                    }}
                                />

                                <Box>
                                    <Chip
                                        label={t("common.search")}
                                        color="primary"
                                        clickable
                                        onClick={handleSearch}
                                    />
                                </Box>
                            </Box>
                        </Box>

                        {/* ===== TABLE ===== */}
                        <Box sx={{ flex: 1, overflow: "hidden" }}>
                            <TableContainer sx={{ height: "100%", overflowY: "auto" }}>
                                <Table stickyHeader>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>{t("violation.table.plate")}</TableCell>
                                            <TableCell>{t("violation.table.date")}</TableCell>
                                            <TableCell>{t("violation.table.behavior")}</TableCell>
                                            <TableCell>{t("violation.table.location")}</TableCell>
                                            <TableCell>{t("violation.table.fine")}</TableCell>
                                            <TableCell>{t("violation.table.status")}</TableCell>
                                            <TableCell>{t("violation.table.action")}</TableCell>

                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {filteredData
                                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                            .map((row) => (
                                                <TableRow key={row.id}>
                                                    <TableCell>{row.plate}</TableCell>
                                                    <TableCell>{row.date}</TableCell>
                                                    <TableCell>{row.behavior}</TableCell>
                                                    <TableCell>{row.location}</TableCell>
                                                    <TableCell>
                                                        {row.fine.toLocaleString()} {t("common.currency")}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            size="small"
                                                            label={
                                                                row.status === "paid"
                                                                    ? t("violation.status.paid")
                                                                    : t("violation.status.unpaid")
                                                            }
                                                            color={row.status === "paid" ? "success" : "warning"}
                                                        />
                                                    </TableCell>

                                                    <TableCell>
                                                        <Box sx={{ display: "flex", gap: 1 }}>
                                                            <Tooltip title={t("common.view")}>
                                                                <IconButton
                                                                    size="small"
                                                                    color="primary"
                                                                    onClick={() => handleView(row.id)}
                                                                >
                                                                    <VisibilityIcon fontSize="small" />
                                                                </IconButton>
                                                            </Tooltip>

                                                            <Tooltip title={t("common.delete")}>
                                                                <IconButton
                                                                    size="small"
                                                                    color="error"
                                                                    onClick={() => handleDelete(row.id)}
                                                                >
                                                                    <DeleteIcon fontSize="small" />
                                                                </IconButton>
                                                            </Tooltip>
                                                        </Box>
                                                    </TableCell>

                                                </TableRow>
                                            ))}

                                        {/* ===== NO DATA ===== */}
                                        {plateSearch && filteredData.length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={7} align="center">
                                                    {t("violation.noViolation")}
                                                </TableCell>
                                            </TableRow>
                                        )}

                                        {!plateSearch && (
                                            <TableRow>
                                                <TableCell colSpan={7} align="center">
                                                    {t("violation.requirePlate")}
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </Box>

                        {/* ===== PAGINATION ===== */}
                        {filteredData.length > 0 && (
                            <TablePagination
                                component="div"
                                rowsPerPageOptions={[10]}
                                count={filteredData.length}
                                rowsPerPage={rowsPerPage}
                                page={page}
                                onPageChange={(_, p) => setPage(p)}
                            />
                        )}


                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default Violations;
