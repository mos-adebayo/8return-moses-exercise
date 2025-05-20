import { Outlet } from "react-router-dom";
import { Box, Typography } from "@mui/material";

const PublicLayout = () => {
  return (
    <Box>
      <Typography>PublicLayout</Typography>
      <Outlet />
    </Box>
  );
};

export default PublicLayout;
