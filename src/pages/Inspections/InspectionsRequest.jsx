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

const mockInspectionRequests = [
    {
        id: 1,
        plate: "30A-12345",
        owner: "Nguyễn Văn A",
        requestDate: "05/02/2025",
        org: "Trung tâm đăng kiểm Cầu Giấy",
        status: "pending",
    },
    {
        id: 2,
        plate: "29B-67890",
        owner: "Trần Văn B",
        requestDate: "06/02/2025",
        org: "Trung tâm đăng kiểm Mỹ Đình",
        status: "pending",
    },
];


function InspectionsRequest() {
    const { t } = useTranslation();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const [openReject, setOpenReject] = useState(false);

    const [openApprove, setOpenApprove] = useState(false);

    const [selected, setSelected] = useState(null);

    const handleReject = (row) => {
        setSelected(row);
        setOpenReject(true);
    };

    const handleApprove = (row) => {
        setSelected(row);
        setOpenApprove(true);
    };

    const handleConfirmReject = () => {
        // TODO: call API reject
        console.log("Reject inspection request:", selected);
        setOpenReject(false);
        setSelected(null);
    };

    const handleConfirmApprove = () => {
        console.log("Approve inspection request:", selected);
        setOpenApprove(false);
        setSelected(null);
    };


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
                            <Typography variant="h6" fontWeight={600}>
                                {t("inspection.request.list")}
                            </Typography>

                        </Box>

                        <Divider sx={{ mb: 2 }} />

                        {/* ===== TABLE ===== */}
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>{t("vehicle.plate")}</TableCell>
                                        <TableCell>{t("vehicle.owner")}</TableCell>
                                        <TableCell>{t("inspection.requestDate")}</TableCell>
                                        <TableCell>{t("inspection.org")}</TableCell>
                                        <TableCell>{t("common.status")}</TableCell>
                                        <TableCell colSpan={2} align="center">{t("common.action")}</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {mockInspectionRequests
                                        .slice(
                                            page * rowsPerPage,
                                            page * rowsPerPage + rowsPerPage
                                        )
                                        .map((row) => (
                                            <TableRow key={row.id} hover>
                                                <TableCell>{row.plate}</TableCell>
                                                <TableCell>{row.owner}</TableCell>
                                                <TableCell>{row.requestDate}</TableCell>
                                                <TableCell>{row.org}</TableCell>
                                                <TableCell>
                                                    <Chip
                                                        label={t("inspection.status.pending")}
                                                        color="warning"
                                                        size="small"
                                                    />
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
                                                        <Button
                                                            size="small"
                                                            color="success"
                                                            variant="contained"
                                                            onClick={() => handleApprove(row)}
                                                        >
                                                            {t("common.approve")}
                                                        </Button>

                                                        <Button
                                                            size="small"
                                                            color="error"
                                                            variant="outlined"
                                                            onClick={() => handleReject(row)}
                                                        >
                                                            {t("common.reject")}
                                                        </Button>
                                                    </Box>

                                                </TableCell>
                                            </TableRow>

                                        ))}
                                </TableBody>
                            </Table>
                        </TableContainer>

                        {/* ===== PAGINATION ===== */}
                        <TablePagination
                            component="div"
                            count={mockInspectionRequests.length}
                            page={page}
                            onPageChange={(_, newPage) => setPage(newPage)}
                            rowsPerPage={rowsPerPage}
                            rowsPerPageOptions={[10]}
                            onRowsPerPageChange={() => { }}
                        />
                    </CardContent>
                </Card>
            </Grid>

            <Dialog open={openApprove} onClose={() => setOpenApprove(false)}>
                <DialogTitle>
                    {t("inspection.approve.title")}
                </DialogTitle>
                <DialogContent>
                    <Typography>
                        {t("inspection.approve.confirm")}{" "}
                        <strong>{selected?.plate}</strong>?
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenApprove(false)}>
                        {t("common.cancel")}
                    </Button>
                    <Button
                        color="success"
                        variant="contained"
                        onClick={handleConfirmApprove}
                    >
                        {t("common.confirm")}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* ===== REJECT DIALOG ===== */}
            <Dialog open={openReject} onClose={() => setOpenReject(false)}>
                <DialogTitle>
                    {t("inspection.reject.title")}
                </DialogTitle>
                <DialogContent>
                    <Typography>
                        {t("inspection.reject.confirm")}{" "}
                        <strong>{selected?.plate}</strong>?
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenReject(false)}>
                        {t("common.cancel")}
                    </Button>
                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleConfirmReject}
                    >
                        {t("common.confirm")}
                    </Button>
                </DialogActions>
            </Dialog>
        </Grid>
    );
}

export default InspectionsRequest