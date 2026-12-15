// Refund service for the payments API
function calculateRefund(order, amount) {
  if (amount <= 0 || amount > order.total) {
    throw new Error("Refund must be positive and within the order total");
  }
  return Math.round(amount * 100) / 100;
}

module.exports = { calculateRefund };
