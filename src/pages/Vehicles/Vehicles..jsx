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
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Chip,
    Divider,

} from "@mui/material";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

const mockVehicles = Array.from({ length: 38 }).map((_, i) => ({
    id: i + 1,
    plate: `30A-${10000 + i}`,
    frameNumber: `FRAME-${100000 + i}`,
    engineNumber: `ENGINE-${200000 + i}`,

    owner: `Chủ xe ${i + 1}`,
    ownerCccd: `0123456789${i % 10}`,
    ownerPhone: `090${1000000 + i}`,

    brand: i % 2 === 0 ? "toyota" : "honda",
    type: i % 2 === 0 ? "car" : "bike",
    color: i % 2 === 0 ? "Đen" : "Trắng",

    inspectionExpiry: "30/12/2025",
    status: i % 3 === 0 ? "locked" : "active",
    reportLost: i % 7 === 0 ? "true" : "false",

    inspections: [
        {
            date: "10/01/2024",
            center: "TT Đăng kiểm 2903D",
            result: "pass", 
            expiry: "10/01/2025",
        },
        {
            date: "10/01/2025",
            center: "TT Đăng kiểm 2903D",
            result: "pass",
            expiry: "10/01/2026",
        },
    ],

    violations:
        i % 4 === 0
            ? [
                {
                    date: "05/02/2025",
                    behavior: "Vượt đèn đỏ",
                    location: "Ngã tư Cầu Giấy",
                    fine: 3000000,
                    status: "unpaid",
                },
            ]
            : [],
}));

function Vehicles() {
    const { t } = useTranslation();
    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(10);

    const [keyword, setKeyword] = useState("");
    const [brand, setBrand] = useState("all");
    const [type, setType] = useState("all");

    const [openDetail, setOpenDetail] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState(null);

    const [editVehicle, setEditVehicle] = useState(null);

    useEffect(() => {
        if (selectedVehicle) {
            setEditVehicle(selectedVehicle);
        }
    }, [selectedVehicle]);


    const handleOpenDetail = (vehicle) => {
        setSelectedVehicle(vehicle);
        setOpenDetail(true);
    };

    const handleCloseDetail = () => {
        setOpenDetail(false);
        setSelectedVehicle(null);
    };

    const handleChange = (field, value) => {
        setEditVehicle((prev) => ({
            ...prev,
            [field]: value,
        }));
    };


    const filteredData = mockVehicles.filter((v) => {
        const matchPlate = v.plate.toLowerCase().includes(keyword.toLowerCase());
        const matchBrand = brand === "all" || v.brand === brand;
        const matchType = type === "all" || v.type === type;
        return matchPlate && matchBrand && matchType;
    });

    return (
        <Grid container sx={{ width: "100%", }}>
            <Grid item xs={12} sx={{ width: "100%" }}>
                <Card sx={{ width: "100%" }}>
                    <CardContent  >
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2,
                            }}
                        >
                            <Typography fontWeight={600} variant="h6">
                                {t("vehicle.title")}
                            </Typography>
                            <Box sx={{
                                display: "flex",
                                gap: 2
                            }}>
                                <TextField
                                    size="small"
                                    select
                                    value={brand}
                                    onChange={(e) => setBrand(e.target.value)}
                                >
                                    <MenuItem value="all">{t("common.all")}</MenuItem>
                                    <MenuItem value="toyota">
                                        {t("vehicle.brands.toyota")}
                                    </MenuItem>
                                    <MenuItem value="honda">
                                        {t("vehicle.brands.honda")}
                                    </MenuItem>
                                </TextField>

                                <TextField
                                    size="small"
                                    select
                                    value={type}
                                    onChange={(e) => setType(e.target.value)}
                                >
                                    <MenuItem value="all">{t("common.all")}</MenuItem>
                                    <MenuItem value="car">
                                        {t("vehicle.types.car")}
                                    </MenuItem>
                                    <MenuItem value="bike">
                                        {t("vehicle.types.bike")}
                                    </MenuItem>
                                    <MenuItem value="truck">
                                        {t("vehicle.types.truck")}
                                    </MenuItem>
                                </TextField>


                                <TextField
                                    size="small"
                                    placeholder={t("common.search")}
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                />

                            </Box>


                        </Box>

                        {/* ===== TABLE ===== */}

                        <TableContainer sx={{
                            width: "100%"
                        }}>
                            <Table sx={{ minWidth: "100%" }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>{t("vehicle.plate")}</TableCell>
                                        <TableCell>{t("vehicle.owner")}</TableCell>
                                        <TableCell>{t("vehicle.brand")}</TableCell>
                                        <TableCell>{t("vehicle.type")}</TableCell>
                                        <TableCell>{t("vehicle.inspectionExpiry")}</TableCell>
                                        <TableCell>{t("vehicle.reportLost")}</TableCell>
                                        <TableCell>{t("vehicle.status")}</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {filteredData
                                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                        .map((row) => (
                                            <TableRow key={row.id} hover sx={{ cursor: "pointer" }}
                                                onClick={() => handleOpenDetail(row)}>
                                                <TableCell>{row.plate}</TableCell>
                                                <TableCell>{row.owner}</TableCell>
                                                <TableCell>
                                                    {t(`vehicle.brands.${row.brand}`)}
                                                </TableCell>
                                                <TableCell>
                                                    {t(`vehicle.types.${row.type}`)}
                                                </TableCell>
                                                <TableCell>{row.inspectionExpiry}</TableCell>
                                                <TableCell>
                                                    {t(`vehicle.types.${row.reportLost}`)}
                                                </TableCell>

                                                <TableCell>
                                                    {t(`vehicle.statuses.${row.status}`)}
                                                </TableCell>
                                            </TableRow>
                                        ))}

                                    {filteredData.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={6} align="center">
                                                {t("common.noData")}
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>


                        {/* ===== PAGINATION ===== */}
                        <TablePagination
                            component="div"
                            rowsPerPageOptions={[10]}
                            count={filteredData.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={(_, p) => setPage(p)}
                        />




                        <Dialog open={openDetail} onClose={handleCloseDetail} maxWidth="lg" fullWidth>
                            <DialogTitle>{t("vehicle.detailTitle")}</DialogTitle>

                            <DialogContent>
                                {editVehicle && (
                                    <>
                                        <Grid container spacing={2} marginY={2}>
                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.plate")}
                                                    value={editVehicle.plate}
                                                    onChange={(e) => handleChange("plate", e.target.value)}
                                                    fullWidth
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.owner")}
                                                    value={editVehicle.owner}
                                                    onChange={(e) => handleChange("owner", e.target.value)}
                                                    fullWidth
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.ownerCccd")}
                                                    value={editVehicle.ownerCccd}
                                                    onChange={(e) => handleChange("ownerCccd", e.target.value)}
                                                    fullWidth
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.ownerPhone")}
                                                    value={editVehicle.ownerPhone}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            {/* ===== ROW 2 ===== */}
                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.brand")}
                                                    value={t(`vehicle.brands.${editVehicle.brand}`)}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.type")}
                                                    value={t(`vehicle.types.${editVehicle.type}`)}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.frameNumber")}
                                                    value={editVehicle.frameNumber}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("vehicle.engineNumber")}
                                                    value={editVehicle.engineNumber}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    select
                                                    label={t("vehicle.reportLost")}
                                                    value={editVehicle.reportLost}
                                                    onChange={(e) =>
                                                        setEditVehicle({
                                                            ...editVehicle,
                                                            reportLost: e.target.value === "true",
                                                        })
                                                    }
                                                    fullWidth
                                                >
                                                    <MenuItem value="false">
                                                        {t("common.no")}
                                                    </MenuItem>
                                                    <MenuItem value="true">
                                                        {t("common.yes")}
                                                    </MenuItem>
                                                </TextField>
                                            </Grid>

                                        </Grid>


                                        <Typography variant="h6" gutterBottom>
                                            {t("vehicle.inspectionHistory")}
                                        </Typography>

                                        <Table size="small">
                                            <TableHead sx={{
                                                backgroundColor: "#1e3a8a", // xanh nhạt
                                            }}>
                                                <TableRow>
                                                    <TableCell sx={{ color: "#fff" }}>{t("inspection.date")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("inspection.center")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("inspection.result")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("inspection.expiry")}</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {selectedVehicle?.inspections?.map((item, idx) => (
                                                    <TableRow key={idx}>
                                                        <TableCell>{item.date}</TableCell>
                                                        <TableCell>{item.center}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={t(`inspection.results.${item.result}`)}
                                                                color={item.result === "pass" ? "success" : "error"}
                                                                size="small"
                                                            />
                                                        </TableCell>
                                                        <TableCell>{item.expiry}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>


                                        {/* ===== LỊCH SỬ VI PHẠM ===== */}
                                        <Typography variant="h6" gutterBottom>
                                            {t("vehicle.violationHistory")}
                                        </Typography>

                                        <Table size="small">
                                            <TableHead sx={{
                                                backgroundColor: "#1e3a8a", // xanh nhạt
                                            }}>
                                                <TableRow>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.date")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.behavior")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.location")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.fine")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.status")}</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {selectedVehicle?.violations?.map((item, idx) => (
                                                    <TableRow key={idx}>
                                                        <TableCell>{item.date}</TableCell>
                                                        <TableCell>{item.behavior}</TableCell>
                                                        <TableCell>{item.location}</TableCell>
                                                        <TableCell>{item.fine.toLocaleString()} đ</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={t(`violation.statuses.${item.status}`)}
                                                                color={item.status === "paid" ? "success" : "warning"}
                                                                size="small"
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </>
                                )}
                            </DialogContent>
                        </Dialog>




                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default Vehicles