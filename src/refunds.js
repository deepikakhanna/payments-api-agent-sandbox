// Refund service for the payments API
function calculateRefund(order, amount) {
  const remaining = order.total - (order.refunded || 0);
  if (amount > remaining) {
    throw new Error("Refund exceeds remaining balance");
  }
  return Math.round(amount * 100) / 100;
}

module.exports = { calculateRefund };
