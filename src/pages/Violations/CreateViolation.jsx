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
    Button,
    Dialog
} from "@mui/material";

import {
    Timeline,
    TimelineItem,
    TimelineSeparator,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
} from "@mui/lab";


import { useParams } from "react-router-dom";
import { useOutletContext } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { VIOLATION_TIMELINE } from "../../helper/constant";

/* ================= MOCK DATA ================= */


/* ================= COMPONENT ================= */
function CreateViolation() {
    const { t } = useTranslation();
    const { showToast } = useOutletContext();
    const navigate = useNavigate()

    const { id } = useParams();
    const [openImage, setOpenImage] = useState(false);

    const [form, setForm] = useState({
        plate: "",
        vehicleType: "car",
        date: "",
        behavior: "",
        location: "",
        fine: "",
        status: "unpaid",
        image: null,
        imagePreview: "",
    });

    const handleChange = (field) => (e) => {
        setForm({ ...form, [field]: e.target.value });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setForm({
            ...form,
            image: file,
            imagePreview: URL.createObjectURL(file),
        });
    };

    const handleSubmit = () => {
        console.log("CREATE VIOLATION:", form);

        showToast("success", t("violation.createSuccess"));
    };



    return (
        <Grid container sx={{ width: "100%", height: "100%" }}>
            <Grid item xs={12} sx={{ width: "100%" }}>

                <Card>
                    <CardContent>
                        <Typography variant="h6" fontWeight={600} mb={3}>
                            {t("violation.create")}
                        </Typography>

                        {/* ===== FORM ===== */}
                        <Grid container spacing={2}>
                            <Grid item xs={12} md={4}>
                                <TextField
                                    label={t("violation.plate")}
                                    value={form.plate}
                                    onChange={handleChange("plate")}
                                    fullWidth
                                    size="small"
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    select
                                    label={t("violation.vehicleType")}
                                    value={form.vehicleType}
                                    onChange={handleChange("vehicleType")}
                                    fullWidth
                                    size="small"
                                >
                                    <MenuItem value="car">
                                        {t("vehicle.types.car")}
                                    </MenuItem>
                                    <MenuItem value="bike">
                                        {t("vehicle.types.bike")}
                                    </MenuItem>
                                </TextField>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    type="date"
                                    label={t("violation.date")}
                                    value={form.date}
                                    onChange={handleChange("date")}
                                    fullWidth
                                    size="small"
                                    InputLabelProps={{ shrink: true }}
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    label={t("violation.behavior")}
                                    value={form.behavior}
                                    onChange={handleChange("behavior")}
                                    fullWidth
                                    size="small"
                                />
                            </Grid>

                            <Grid item xs={12} md={6}>
                                <TextField
                                    label={t("violation.location")}
                                    value={form.location}
                                    onChange={handleChange("location")}
                                    fullWidth
                                    size="small"
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    type="number"
                                    label={t("violation.fine")}
                                    value={form.fine}
                                    onChange={handleChange("fine")}
                                    fullWidth
                                    size="small"
                                />
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <TextField
                                    select
                                    label={t("violation.status")}
                                    value={form.status}
                                    onChange={handleChange("status")}
                                    fullWidth
                                    size="small"
                                >
                                    <MenuItem value="unpaid">
                                        {t("violation.status.unpaid")}
                                    </MenuItem>
                                    <MenuItem value="paid">
                                        {t("violation.status.paid")}
                                    </MenuItem>
                                </TextField>
                            </Grid>
                        </Grid>

                        {/* ===== IMAGE ===== */}
                        <Box sx={{ mt: 4 }}>
                            <Typography fontWeight={600} mb={1}>
                                {t("violation.image")}
                            </Typography>

                            <Button variant="outlined" component="label">
                                Chọn ảnh vi phạm
                                <input
                                    hidden
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </Button>

                            {form.imagePreview && (
                                <Box
                                    component="img"
                                    src={form.imagePreview}
                                    alt="preview"
                                    sx={{
                                        mt: 2,
                                        width: "100%",
                                        height: "40vh",
                                        objectFit: "contain",
                                        borderRadius: 2,
                                        border: "1px solid #e0e0e0",
                                    }}
                                />
                            )}
                        </Box>

                        {/* ===== ACTION ===== */}
                        <Box sx={{ mt: 4, gap: 2, display: "flex", justifyContent: "flex-end" }}>
                            <Button
                                variant="outlined"
                                onClick={() => navigate(-1)}
                            >
                                {t("common.back")}
                            </Button>
                            <Button
                                variant="contained"
                                onClick={handleSubmit}
                            >
                                {t("common.create")}
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
    );
}

export default CreateViolation;
