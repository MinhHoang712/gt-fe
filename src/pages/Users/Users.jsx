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



const mockUsers = Array.from({ length: 38 }).map((_, i) => ({
    id: i + 1,

    identity: `01234567890${i % 10}`,
    name: `Nguyễn Văn ${String.fromCharCode(65 + (i % 26))}`,
    phone: `090${1000000 + i}`,
    address: `Phường ${i % 10 + 1}, Quận ${i % 5 + 1}, Hà Nội`,
    birthday: `199${i % 10}-0${(i % 9) + 1}-15`,

    status: i % 3 === 0 ? "locked" : "active",

    vehicles: [
        {
            plate: `30A-${10000 + i}`,
            brand: i % 2 === 0 ? "toyota" : "honda",
            type: i % 2 === 0 ? "car" : "bike",
            inspectionExpiry: "30/12/2025",
            result: "pass",
        },
        ...(i % 4 === 0
            ? [
                {
                    plate: `29B-${20000 + i}`,
                    brand: "honda",
                    type: "bike",
                    inspectionExpiry: "15/08/2025",
                    result: "pass",
                },
            ]
            : []),
    ],

    violations:
        i % 5 === 0
            ? [
                {
                    date: "05/02/2025",
                    behavior: "Vượt đèn đỏ",
                    location: "Ngã tư Cầu Giấy",
                    vehicle: `30A-${10000 + i}`,
                    fine: 3000000,
                    status: "unpaid",
                },
            ]
            : [],
}));

function Users() {
    const { t } = useTranslation();
    const [page, setPage] = useState(0);
    const [rowsPerPage] = useState(10);

    const [keyword, setKeyword] = useState("");
    const [brand, setBrand] = useState("all");
    const [type, setType] = useState("all");

    const [openDetail, setOpenDetail] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const [editUser, setEditUser] = useState(null);

    useEffect(() => {
        if (selectedUser) {
            setEditUser(selectedUser);
        }
    }, [selectedUser]);


    const handleOpenDetail = (User) => {
        setSelectedUser(User);
        setOpenDetail(true);
    };

    const handleCloseDetail = () => {
        setOpenDetail(false);
        setSelectedUser(null);
    };

    const handleChange = (field, value) => {
        setEditUser((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const filteredData = mockUsers.filter((v) => {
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
                                {t("User.title")}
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
                                        <TableCell>{t("User.identity")}</TableCell>
                                        <TableCell>{t("User.name")}</TableCell>
                                        <TableCell>{t("User.phone")}</TableCell>
                                        <TableCell>{t("User.address")}</TableCell>
                                        <TableCell>{t("User.birthday")}</TableCell>
                                        <TableCell>{t("User.status")}</TableCell>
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
                                                    {t(`User.statuses.${row.status}`)}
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
                            <DialogTitle>{t("User.detailTitle")}</DialogTitle>

                            <DialogContent>
                                {editUser && (
                                    <>
                                        <Grid container spacing={2} marginY={2}>
                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("User.identity")}
                                                    value={editUser.identity}
                                                    onChange={(e) => handleChange("plate", e.target.value)}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("User.name")}
                                                    value={editUser.name}
                                                    onChange={(e) => handleChange("owner", e.target.value)}
                                                    fullWidth
                                                    disabled

                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("User.phone")}
                                                    value={editUser.phone}
                                                    onChange={(e) => handleChange("phone", e.target.value)}
                                                    fullWidth
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("User.address")}
                                                    value={editUser.address}
                                                    fullWidth
                                                    onChange={(e) => handleChange("address", e.target.value)}

                                                />
                                            </Grid>

                                            {/* ===== ROW 2 ===== */}
                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("User.birthday")}
                                                    value={editUser.birthday}
                                                    fullWidth
                                                    disabled
                                                />
                                            </Grid>

                                            <Grid item xs={12} md={4}>
                                                <TextField
                                                    label={t("User.status")}
                                                    value={editUser.status}
                                                    fullWidth
                                                    onChange={(e) => handleChange("address", e.target.value)}
                                                />
                                            </Grid>

                                        </Grid>


                                        <Typography variant="h6" gutterBottom>
                                            {t("User.vehicles")}
                                        </Typography>

                                        <Table size="small">
                                            <TableHead sx={{
                                                backgroundColor: "#1e3a8a", // xanh nhạt
                                            }}>
                                                <TableRow>
                                                    <TableCell sx={{ color: "#fff" }}>{t("vehicle.plate")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("vehicle.brand")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("vehicle.type")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("vehicle.inspectionExpiry")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("vehicle.status")}</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {selectedUser?.vehicles?.map((item, idx) => (
                                                    <TableRow key={idx}>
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

                                        <Typography variant="h6" gutterBottom>
                                            {t("User.violationHistory")}
                                        </Typography>

                                        <Table size="small">
                                            <TableHead sx={{
                                                backgroundColor: "#1e3a8a", // xanh nhạt
                                            }}>
                                                <TableRow>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.date")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.behavior")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.location")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.vehicle")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.fine")}</TableCell>
                                                    <TableCell sx={{ color: "#fff" }}>{t("violation.status")}</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {selectedUser?.violations?.map((item, idx) => (
                                                    <TableRow key={idx}>
                                                        <TableCell>{item.date}</TableCell>
                                                        <TableCell>{item.behavior}</TableCell>
                                                        <TableCell>{item.location}</TableCell>
                                                        <TableCell>{item.vehicle}</TableCell>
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

export default Users