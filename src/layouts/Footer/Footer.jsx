import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        textAlign: "center",
        bgcolor: "#f5f5f5",

      }}
    >
      <Typography variant="body2" color="text.secondary">
        © 2025 MERN System
      </Typography>
    </Box>
  );
}