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
    Dialog,
    Button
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

import { useTranslation } from "react-i18next";
import { useState } from "react";

import { VIOLATION_TIMELINE } from "../../helper/constant";

/* ================= MOCK DATA ================= */
const mockViolationDetails = [
    {
        id: 1,
        plate: "30A-12345",
        vehicleType: "car",
        date: "05/02/2025",
        behavior: "Vượt đèn đỏ",
        location: "Ngã tư Cầu Giấy",
        fine: 3000000,
        status: 3, // 👈 1 → 4 (step hiện tại)
        image:
            "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9",

    },
];

/* ================= COMPONENT ================= */
function Violation() {
    const { t } = useTranslation();

    const { id } = useParams();
    const [openImage, setOpenImage] = useState(false);
    const currentUserRole = "admin";
    const canEdit = ["admin", "officer"].includes(currentUserRole);



    const violation = mockViolationDetails.find(
        (v) => v.id === Number(id)
    );

    return (
        <Grid container sx={{ width: "100%", height: "100%" }}>
            <Grid item xs={12} sx={{ width: "100%" }}>
                <Box sx={{ mt: 3 }}>
                    <Typography variant="subtitle1" fontWeight={600} mb={2}>
                        {t("violation.timeline")}
                    </Typography>

                    <Timeline
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "flex-start",
                            p: 0,
                        }}
                    >
                        {VIOLATION_TIMELINE.map((step, index) => {
                            const stepIndex = index + 1;
                            const isDone = stepIndex <= violation.status;

                            return (
                                <TimelineItem
                                    key={index}
                                    sx={{
                                        minWidth: 180,
                                        width: "100%",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        p: 0,
                                    }}
                                >
                                    {/* ===== STEP NUMBER ===== */}
                                    <Box
                                        sx={{
                                            width: 36,
                                            height: 36,
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontWeight: 600,
                                            color: isDone ? "#fff" : "text.secondary",
                                            bgcolor: isDone ? "success.main" : "grey.300",
                                            mb: 1,
                                        }}
                                    >
                                        {stepIndex}
                                    </Box>

                                    {/* ===== CONTENT ===== */}
                                    <TimelineContent sx={{ textAlign: "center", mt: 0 }}>
                                        <Typography
                                            fontWeight={500}
                                            color={isDone ? "text.primary" : "text.secondary"}
                                        >
                                            {t(step.title)}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color={isDone ? "text.primary" : "text.secondary"}
                                        >
                                            {t(step.description)}
                                        </Typography>
                                    </TimelineContent>
                                </TimelineItem>
                            );
                        })}
                    </Timeline>
                </Box>

                <Box sx={{ mt: 3 }}>
                    <Typography variant="subtitle1" fontWeight={600} mb={2}>
                        {t("violation.detail")}
                    </Typography>

                    <Grid container spacing={2} >
                        <Grid item xs={12} md={4}>
                            <TextField
                                label={t("violation.plate")}
                                value={violation?.plate || ""}
                                fullWidth
                                size="small"
                                disabled={!canEdit}

                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                label={t("violation.vehicleType")}
                                value={
                                    violation?.vehicleType === "car"
                                        ? t("vehicle.types.car")
                                        : t("vehicle.types.bike")
                                }
                                fullWidth
                                size="small"
                                disabled={!canEdit}

                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                label={t("violation.date")}
                                value={violation?.date || ""}
                                fullWidth
                                size="small"
                                disabled={!canEdit}

                            />
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <TextField
                                label={t("violation.behavior")}
                                value={violation?.behavior || ""}
                                fullWidth
                                size="small"
                                disabled={!canEdit}

                            />
                        </Grid>

                        <Grid item xs={12} md={6}>
                            <TextField
                                label={t("violation.location")}
                                value={violation?.location || ""}
                                fullWidth
                                size="small"
                                disabled={!canEdit}

                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                label={t("violation.fine")}
                                value={
                                    violation
                                        ? `${violation.fine.toLocaleString()} ${t("common.currency")}`
                                        : ""
                                }
                                fullWidth
                                size="small"
                                disabled={!canEdit}

                            />
                        </Grid>

                        <Grid item xs={12} md={4}>
                            <TextField
                                select={canEdit}
                                label={t("violation.status")}
                                value={violation?.status}
                                fullWidth
                                size="small"
                                disabled={!canEdit}
                            >
                                <MenuItem value={1}>{t("violation.step.detected")}</MenuItem>
                                <MenuItem value={2}>{t("violation.step.recorded")}</MenuItem>
                                <MenuItem value={3}>{t("violation.step.notified")}</MenuItem>
                                <MenuItem value={4}>{t("violation.step.paid")}</MenuItem>
                            </TextField>
                        </Grid>
                    </Grid>
                </Box>

                <Box sx={{ mt: 4 }}>
                    <Typography variant="subtitle1" fontWeight={600} mb={2}>
                        {t("violation.image")}
                    </Typography>

                    <Box
                        component="img"
                        src={violation?.image}
                        alt="violation"
                        onClick={() => setOpenImage(true)}

                        sx={{
                            width: "100%",
                            height: "40vh",
                            objectFit: "cover",
                            borderRadius: 2,
                            border: "1px solid #e0e0e0",
                        }}
                    />

                    {canEdit && (
                        <Box sx={{ mb: 2 }}>
                            <Button variant="outlined" component="label">
                                {t("violation.changeImage")}
                                <input hidden accept="image/*" type="file" />
                            </Button>
                        </Box>
                    )}
                </Box>

                {canEdit && (
                    <Box
                        sx={{
                            mt: 4,
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: 2,
                        }}
                    >
                        <Button variant="outlined">
                            {t("common.cancel")}
                        </Button>

                        <Button variant="contained" color="primary">
                            {t("common.save")}
                        </Button>
                    </Box>
                )}

                <Dialog
                    open={openImage}
                    onClose={() => setOpenImage(false)}
                    maxWidth={false}
                    PaperProps={{
                        sx: {
                            bgcolor: "transparent",
                            boxShadow: "none",
                        },
                    }}
                >
                    <Box
                        component="img"
                        src={violation?.image}
                        alt="violation-full"
                        sx={{
                            maxWidth: "90vw",
                            maxHeight: "90vh",
                            objectFit: "contain",
                            borderRadius: 2,
                            bgcolor: "#000",
                        }}
                    />
                </Dialog>
            </Grid>
        </Grid>
    );
}

export default Violation;
