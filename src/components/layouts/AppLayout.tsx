import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

const AppLayout = () => {
  return (
    <Box py={4}>
      <Outlet />
    </Box>
  );
};

export default AppLayout;
