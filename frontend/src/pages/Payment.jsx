import { useParams } from "react-router-dom";

export default function Payment() {
  const { orderNumber } = useParams();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Payment Page 💳</h2>
      <p>Processing payment for order: {orderNumber}</p>
      <p>(Integrate Stripe/PayPal here)</p>
    </div>
  );
}
