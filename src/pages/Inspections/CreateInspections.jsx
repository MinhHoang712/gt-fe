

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
import { useOutletContext } from "react-router-dom";



const mockOrgs = [
    { id: 1, name: "Trung tâm đăng kiểm Cầu Giấy" },
    { id: 2, name: "Trung tâm đăng kiểm Mỹ Đình" },
];


function CreateInspections() {
    const { t } = useTranslation();
    const [page, setPage] = useState(0);
    const { showToast } = useOutletContext();


    const [form, setForm] = useState({
        plate: "",
        vehicleType: "car",
        orgId: "",
        expireDate: "",

        ownerName: "",
        ownerPhone: "",
        ownerCccd: "",

        images: [],
    });

    const handleUploadImages = (e) => {
        const files = Array.from(e.target.files);

        if (files.length + form.images.length > 4) {

            showToast("success", t("createInspections.limitImage"));

            return;
        }

        setForm({
            ...form,
            images: [...form.images, ...files],
        });
    };

    const handleRemoveImage = (index) => {
        const newImages = [...form.images];
        newImages.splice(index, 1);

        setForm({
            ...form,
            images: newImages,
        });
    };

    const handleChange = (field) => (e) => {
        setForm({
            ...form,
            [field]: e.target.value,
        });
    };

    const handleSubmit = () => {
        // TODO: call API create inspection
        console.log("Create inspection request:", form);
    };



    return (
        <Grid container sx={{ width: "100%", }}>
            <Grid item xs={12} sx={{ width: "100%" }}>
                <Card sx={{ width: "100%" }}>
                    <CardContent  >
                        <Typography variant="h6" fontWeight={600} mb={2}>
                            {t("inspection.create.title")}
                        </Typography>

                        <Divider sx={{ mb: 3 }} />

                        {/* ===== FORM ===== */}
                        <Grid container spacing={2}>
                            <Box display="flex" flexDirection="column" gap={2}>
                                <Grid item xs={12} md={3}>
                                    <TextField
                                        label={t("vehicle.plate")}
                                        value={form.plate}
                                        onChange={handleChange("plate")}
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>

                                <Grid item xs={12} md={3}>
                                    <TextField
                                        select
                                        label={t("vehicle.type")}
                                        value={form.vehicleType}
                                        onChange={handleChange("vehicleType")}
                                        fullWidth
                                        size="small"
                                    >
                                        <MenuItem value="car">{t("vehicle.types.car")}</MenuItem>
                                        <MenuItem value="bike">{t("vehicle.types.bike")}</MenuItem>
                                    </TextField>
                                </Grid>

                                <Grid item xs={12} md={3}>
                                    <TextField
                                        select
                                        label={t("inspection.org")}
                                        value={form.orgId}
                                        onChange={handleChange("orgId")}
                                        fullWidth
                                        size="small"
                                    >
                                        {mockOrgs.map((org) => (
                                            <MenuItem key={org.id} value={org.id}>
                                                {org.name}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>

                                <Grid item xs={12} md={3}>
                                    <TextField
                                        type="date"
                                        label={t("inspection.expireDate")}
                                        value={form.expireDate}
                                        onChange={handleChange("expireDate")}
                                        fullWidth
                                        size="small"
                                        InputLabelProps={{ shrink: true }}
                                    />
                                </Grid>

                                <Grid item xs={12} md={3}>
                                    <TextField
                                        label={t("vehicle.ownerName")}
                                        value={form.ownerName}
                                        onChange={handleChange("ownerName")}
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>

                                <Grid item xs={12} md={3}>
                                    <TextField
                                        label={t("vehicle.ownerPhone")}
                                        value={form.ownerPhone}
                                        onChange={handleChange("ownerPhone")}
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>

                                <Grid item xs={12} md={3}>
                                    <TextField
                                        label={t("vehicle.ownerCccd")}
                                        value={form.ownerCccd}
                                        onChange={handleChange("ownerCccd")}
                                        fullWidth
                                        size="small"
                                    />
                                </Grid>
                            </Box>
                            <Box>
                                <Grid item xs={12} md={6}>
                                    <Card >
                                        <CardContent>
                                            <Typography fontWeight={600} mb={2}>
                                                {t("inspection.uploadImage")}
                                            </Typography>

                                            <Button variant="outlined" component="label">
                                                {t("inspection.upload")}
                                                <input
                                                    hidden
                                                    type="file"
                                                    multiple
                                                    accept="image/*"
                                                    onChange={handleUploadImages}
                                                />
                                            </Button>

                                            <Typography variant="body2" color="text.secondary" mt={1}>
                                                {form.images.length}/4 ảnh
                                            </Typography>

                                            <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                                                {form.images.map((file, index) => (
                                                    <Box key={index} sx={{ position: "relative" }}>
                                                        <Box
                                                            component="img"
                                                            src={URL.createObjectURL(file)}
                                                            sx={{
                                                                width: 250,
                                                                height: 250,
                                                                objectFit: "cover",
                                                                borderRadius: 1,
                                                                border: "1px solid #e0e0e0",
                                                            }}
                                                        />

                                                        <Button
                                                            size="small"
                                                            color="error"
                                                            onClick={() => handleRemoveImage(index)}
                                                            sx={{
                                                                position: "absolute",
                                                                top: -10,
                                                                right: -10,
                                                                minWidth: 24,
                                                                height: 24,
                                                                borderRadius: "50%",
                                                                p: 0,
                                                            }}
                                                        >
                                                            ×
                                                        </Button>
                                                    </Box>
                                                ))}

                                            </Box>

                                        </CardContent>
                                    </Card>

                                </Grid>
                            </Box>

                        </Grid>

                        <Box
                            sx={{
                                mt: 4,
                                display: "flex",
                                justifyContent: "flex-end",
                                gap: 2,
                            }}
                        >
                            <Button
                                variant="outlined"
                                onClick={() => window.history.back()}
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
        </Grid >
    );
}

export default CreateInspections

