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
} from "@mui/material";
import { useTranslation } from "react-i18next";
import { useState } from "react";

/* ================= MOCK DATA ================= */
const mockOrganizations = Array.from({ length: 18 }).map((_, i) => ({
  id: i + 1,
  code: `29${String(i + 1).padStart(2, "0")}D`,
  name: `Trung tâm Đăng kiểm ${i + 1}`,
  address: `Số ${10 + i}, Đường ${i + 1}, Quận ${i % 5 + 1}, Hà Nội`,
  phone: `0243${100000 + i}`,
  manager: `Ông Nguyễn Văn ${String.fromCharCode(65 + (i % 26))}`,
  status: i % 4 === 0 ? "suspended" : "active",
}));

/* ================= UTILS ================= */
const normalize = (str = "") =>
  str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/* ================= COMPONENT ================= */
function Organizations() {
  const { t } = useTranslation();

  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  /* ===== SEARCH: tên hoặc mã trung tâm ===== */
  const filteredData = mockOrganizations.filter((o) => {
    const kw = normalize(keyword.trim());
    if (!kw) return true;

    return (
      normalize(o.name).includes(kw) ||
      normalize(o.code).includes(kw)
    );
  });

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
              }}
            >
              <Typography fontWeight={600} variant="h6">
                {t("organization.title")}
              </Typography>

              <TextField
                size="small"
                placeholder={t("common.search")}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />

            </Box>

            {/* ===== TABLE ===== */}
            <Box sx={{ flex: 1, overflow: "hidden" }}>
              <TableContainer sx={{ height: "100%", overflowY: "auto" }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("org.code")}</TableCell>
                      <TableCell>{t("org.name")}</TableCell>
                      <TableCell>{t("org.address")}</TableCell>
                      <TableCell>{t("org.hotline")}</TableCell>
                      <TableCell>{t("org.director")}</TableCell>
                      <TableCell>{t("org.status")}</TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {filteredData
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row) => (
                        <TableRow key={row.id} hover>
                          <TableCell>{row.code}</TableCell>
                          <TableCell>{row.name}</TableCell>
                          <TableCell>{row.address}</TableCell>
                          <TableCell>{row.phone}</TableCell>
                          <TableCell>{row.manager}</TableCell>
                          <TableCell>
                            <Chip
                              size="small"
                              label={
                                row.status === "active"
                                  ? "Hoạt động"
                                  : "Tạm dừng"
                              }
                              color={
                                row.status === "active"
                                  ? "success"
                                  : "warning"
                              }
                            />
                          </TableCell>
                        </TableRow>
                      ))}

                    {filteredData.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} align="center">
                          {t("common.noData") || "Không có dữ liệu"}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>

            {/* ===== PAGINATION ===== */}
            <TablePagination
              component="div"
              rowsPerPageOptions={[10]}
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

export default Organizations;
