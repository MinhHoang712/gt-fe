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
    MenuItem
} from "@mui/material";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const mockVehicles = Array.from({ length: 38 }).map((_, i) => ({
    id: i + 1,
    plate: `30A-${10000 + i}`,
    owner: `Chủ xe ${i + 1}`,
    brand: i % 2 === 0 ? "toyota" : "honda",
    type: i % 2 === 0 ? "car" : "bike",
    inspectionExpiry: "30/12/2025",
    status: i % 3 === 0 ? "locked" : "active",
}));

function Vehicles() {
    const { t } = useTranslation();
    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(6);

    const [keyword, setKeyword] = useState("");
    const [brand, setBrand] = useState("all");
    const [type, setType] = useState("all");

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
                        {/* ===== HEADER ===== */}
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
                        <TableContainer sx={{ width: "100%" }}>
                            <Table sx={{ minWidth: "100%" }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>{t("vehicle.plate")}</TableCell>
                                        <TableCell>{t("vehicle.owner")}</TableCell>
                                        <TableCell>{t("vehicle.brand")}</TableCell>
                                        <TableCell>{t("vehicle.type")}</TableCell>
                                        <TableCell>{t("vehicle.inspectionExpiry")}</TableCell>
                                        <TableCell>{t("vehicle.status")}</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {filteredData
                                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                        .map((row) => (
                                            <TableRow key={row.id} hover>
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
                            rowsPerPageOptions={[6]}
                            count={filteredData.length}
                            rowsPerPage={rowsPerPage}
                            page={page}
                            onPageChange={(_, p) => setPage(p)}
                        />
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default Vehicles