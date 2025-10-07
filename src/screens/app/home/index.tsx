import { Container, Stack } from "@mui/material";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchOrders } from "../../../api/orders.ts";
import OrderCard from "../../../components/order-card";

const HomeScreen = () => {
  const [query, setQuery] = useState("");

  const { data, refetch } = useQuery({
    queryKey: ["orders", query],
    queryFn: () => fetchOrders(query),
  });

  const handleSearch = () => {
    void refetch();
  };

  const orders = data || [];

  return (
    <Container>
      <Stack gap={2}>
        <TextField
          label="Order Number"
          variant="outlined"
          placeholder={"Enter order number"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleSearch} edge="end">
                    <SearchIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Stack gap={1}>
          {orders.map((order) => {
            return <OrderCard key={order.id} order={order} />;
          })}
        </Stack>
      </Stack>
    </Container>
  );
};

export default HomeScreen;
