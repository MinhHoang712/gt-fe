import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import { PieChart, BarChart } from "@mui/x-charts";
import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();
  const days = [
  t("dashboard.days.mon"),
  t("dashboard.days.tue"),
  t("dashboard.days.wed"),
  t("dashboard.days.thu"),
  t("dashboard.days.fri"),
  t("dashboard.days.sat"),
  t("dashboard.days.sun"),
];

  return (
    <Grid
      container
      sx={{
        height: "100%",
        width: "100%",
        border: "1px solid #e5e7eb",
      }}
    >
      <Grid item xs={12} md={6} sx={{
        height: { xs: "auto", md: "50%" },
        width: { xs: "auto", md: "50%" },
        borderRight: "1px solid #e5e7eb",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
      }}>
        <Box sx={{ flex: 1, p: 2 }}>
          <Typography fontWeight={600} mb={1}>
            {t("dashboard.inspectionToday")}
          </Typography>
          <PieChart
            series={[
              {
                data: [
                  { id: 0, value: 120, label: t("dashboard.pass") },
                  { id: 1, value: 35, label: t("dashboard.fail") },
                ],
              },
            ]}
            height={220}
          />
        </Box>

      </Grid>

      {/* Góc 2 */}
      <Grid item xs={12} md={6} sx={{
        height: { xs: "auto", md: "50%" },
        width: { xs: "auto", md: "50%" },
        borderRight: "1px solid #e5e7eb",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
      }}>
        <Box sx={{ flex: 1, p: 2 }}>
          <Typography fontWeight={600} mb={1}>
            {t("dashboard.totalAccounts")}
          </Typography>

          <Box
            sx={{
              minHeight: 220,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <Typography variant="h2" color="primary">
              1,248
            </Typography>
            <Typography color="text.secondary">
              {t("dashboard.accountTypes")}
            </Typography>
          </Box>
        </Box>
      </Grid>

      <Grid item xs={12} md={6} sx={{
        height: { xs: "auto", md: "50%" },
        width: { xs: "auto", md: "50%" },
        borderRight: "1px solid #e5e7eb",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
      }}>
        <Box sx={{ flex: 1, p: 2 }}>
          <Typography fontWeight={600} mb={1}>
            {t("dashboard.weekViolations")}
          </Typography>

          <BarChart
            xAxis={[
              {
                scaleType: "band",
                data: days,
              },
            ]}
            series={[
              {
                data: [12, 19, 8, 15, 22, 18, 10],
                label: t("dashboard.violations"),
              },
            ]}
            height={220}
          />
        </Box>
      </Grid>

      {/* Góc 4 */}
      <Grid item xs={12} md={6} sx={{
        height: { xs: "auto", md: "50%" },
        width: { xs: "auto", md: "50%" },
        borderRight: "1px solid #e5e7eb",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
      }}>
        <Box sx={{ flex: 1, p: 2 }}>

          <Typography fontWeight={600} mb={1}>
            {t("dashboard.pendingRequests")}
          </Typography>

          <BarChart
            xAxis={[
              {
                scaleType: "band",
                data: [
                  t("request.inspection"),
                  t("request.changeInspection"),
                  t("request.lostVehicle"),
                  t("request.changeOwner"),
                  t("request.report"),
                ],
              },
            ]}
            series={[
              {
                data: [25, 14, 6, 9, 11],
                label: t("dashboard.quantity"),
              },
            ]}
            height={220}
          />
        </Box>
      </Grid>
    </Grid>
  );
}

export default Home