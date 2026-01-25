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

const normalize = (str = "") =>
    str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");



const mockOfficers = Array.from({ length: 38 }).map((_, i) => ({
    id: i + 1,
    identity: `01234567890${i % 10}`,
    name: `Nguyễn Văn ${String.fromCharCode(65 + (i % 26))}`,
    phone: `090${1000000 + i}`,
    address: `Phường ${i % 10 + 1}, Quận ${i % 5 + 1}, Hà Nội`,
    birthday: `199${i % 10}-0${(i % 9) + 1}-15`,
    status: i % 3 === 0 ? "locked" : "active",
    orgId: (i % 3) + 1,
}));

const mockOrgs = [
    { id: 1, name: "Cục Đăng Kiểm Hà Nội" },
    { id: 2, name: "Cục Đăng Kiểm TP.HCM" },
    { id: 3, name: "Cục Đăng Kiểm Đà Nẵng" },
];


function Officers() {
    const { t } = useTranslation();
    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(10);

    const [keyword, setKeyword] = useState("");
    const [brand, setBrand] = useState("all");
    const [type, setType] = useState("all");

    const [openDetail, setOpenDetail] = useState(false);
    const [selectedofficers, setSelectedofficers] = useState(null);

    const [editofficers, setEditofficers] = useState(null);

    useEffect(() => {
        if (selectedofficers) {
            setEditofficers(selectedofficers);
        }
    }, [selectedofficers]);


    const handleOpenDetail = (officers) => {
        setSelectedofficers(officers);
        setOpenDetail(true);
    };

    const handleCloseDetail = () => {
        setOpenDetail(false);
        setSelectedofficers(null);
    };

    const handleChange = (field, value) => {
        setEditofficers((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const filteredData = mockOfficers.filter((v) => {
        const kw = normalize(keyword.trim());

        if (!kw) return true;

        return (
            normalize(v.identity).includes(kw) ||
            normalize(v.name).includes(kw)
        );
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
                                {t("officers.title")}
                            </Typography>
                            <Box sx={{
                                display: "flex",
                                gap: 2
                            }}>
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
                                        <TableCell>{t("officers.identity")}</TableCell>
                                        <TableCell>{t("officers.name")}</TableCell>
                                        <TableCell>{t("officers.phone")}</TableCell>
                                        <TableCell>{t("officers.address")}</TableCell>
                                        <TableCell>{t("officers.birthday")}</TableCell>
                                        <TableCell>{t("officers.status")}</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {filteredData
                                        .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                        .map((row) => (
                                            <TableRow key={row.id} hover sx={{ cursor: "pointer" }}
                                                onClick={() => handleOpenDetail(row)}>
                                                <TableCell>{row.identity}</TableCell>
                                                <TableCell>{row.name}</TableCell>
                                                <TableCell>{row.phone}</TableCell>
                                                <TableCell>{row.address}</TableCell>
                                                <TableCell>{row.birthday}</TableCell>
                                                <TableCell>
                                                    {t(`officers.statuses.${row.status}`)}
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
                            <DialogTitle>{t("officers.detailTitle")}</DialogTitle>

                            <DialogContent>
                                {editofficers && (
                                    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
                                        {/* ===== ROW 1 ===== */}
                                        <Box sx={{ display: "flex", gap: 2 }}>
                                            <TextField
                                                label={t("officers.identity")}
                                                value={editofficers.identity}
                                                onChange={(e) => handleChange("identity", e.target.value)}
                                                fullWidth
                                            />

                                            <TextField
                                                label={t("officers.name")}
                                                value={editofficers.name}
                                                onChange={(e) => handleChange("name", e.target.value)}
                                                fullWidth
                                            />

                                            <TextField
                                                label={t("officers.phone")}
                                                value={editofficers.phone}
                                                onChange={(e) => handleChange("phone", e.target.value)}
                                                fullWidth
                                            />

                                            <TextField
                                                type="date"
                                                label={t("officers.birthday")}
                                                value={editofficers.birthday}
                                                onChange={(e) => handleChange("birthday", e.target.value)}
                                                InputLabelProps={{ shrink: true }}
                                                fullWidth
                                            />
                                        </Box>

                                        {/* ===== ROW 2 ===== */}
                                        <Box>
                                            <TextField
                                                label={t("officers.address")}
                                                value={editofficers.address}
                                                onChange={(e) => handleChange("address", e.target.value)}
                                                fullWidth
                                            />
                                        </Box>

                                        {/* ===== ROW 3 ===== */}
                                        <Box sx={{ display: "flex", gap: 2 }}>
                                            <TextField
                                                select
                                                label={t("officers.org")}
                                                value={editofficers.org}
                                                onChange={(e) => handleChange("org", e.target.value)}
                                                fullWidth
                                            >
                                                {mockOrgs.map((org) => (
                                                    <MenuItem key={org.id} value={org.id}>
                                                        {org.name}
                                                    </MenuItem>
                                                ))}
                                            </TextField>

                                            <TextField
                                                select
                                                label={t("officers.status")}
                                                value={editofficers.status}
                                                onChange={(e) => handleChange("status", e.target.value)}
                                                fullWidth
                                            >
                                                <MenuItem value="active">
                                                    {t("officers.statuses.active")}
                                                </MenuItem>
                                                <MenuItem value="locked">
                                                    {t("officers.statuses.locked")}
                                                </MenuItem>
                                            </TextField>
                                        </Box>
                                    </Box>
                                )}
                            </DialogContent>


                            <DialogActions sx={{ justifyContent: "flex-end" }}>


                                <Box sx={{ display: "flex", gap: 1 }}>
                                    <Button variant="outlined"
                                        onClick={handleCloseDetail}>
                                        {t("common.cancel")}
                                    </Button>
                                    <Button
                                        color="error"
                                        variant="outlined"
                                        onClick={() => {
                                            console.log("Delete officer:", editofficers.id);
                                            handleCloseDetail();
                                        }}
                                    >
                                        {t("common.delete")}
                                    </Button>
                                    <Button variant="contained">
                                        {t("common.save")}
                                    </Button>
                                </Box>
                            </DialogActions>
                        </Dialog>

                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default Officers