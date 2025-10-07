import { Order, OrderStatus } from "../../types/orders.ts";
import { Box, Card, CardContent, Chip, Stack, Typography } from "@mui/material";

type Props = {
  order: Order;
};
const OrderCard = ({ order }: Props) => {
  const renderStatus = () => {
    switch (order.status) {
      case OrderStatus.PENDING:
        return <Chip label="Pending" color="secondary" />;
      case OrderStatus.REJECTED:
        return <Chip label="Rejected" color="error" />;
      case OrderStatus.ACTIVE:
        return <Chip label="Active" color="success" />;
      default:
        return <Chip label="Pending" color="info" />;
    }
  };

  return (
    <Card>
      <CardContent>
        <Stack justifyContent="flex-start" gap={2}>
          <Typography variant="h4">{order.name}</Typography>
          <Box>{renderStatus()}</Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default OrderCard;
