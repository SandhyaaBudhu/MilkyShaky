const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const auth = require("../middleware/auth");

router.post("/", auth.protect, orderController.createOrder);
router.get("/my-orders", auth.protect, orderController.getMyOrders);
router.get("/:id", auth.protect, orderController.getOrderById);
router.get("/", auth.protect, auth.authorize("Manager", "Admin"), orderController.getAllOrders);
router.post("/:orderNumber/confirm-payment", auth.protect, orderController.confirmPayment);

module.exports = router;
