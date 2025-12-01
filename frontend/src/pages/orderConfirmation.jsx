import { useParams } from "react-router-dom";

export default function OrderConfirmation() {
  const { orderNumber } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Order Confirmed 🎉</h2>
      <p>Your order number is: {orderNumber}</p>
      <p>Thank you for your order!</p>
    </div>
  );
}
