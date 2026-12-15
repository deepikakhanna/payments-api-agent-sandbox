// Refund service for the payments API
function calculateRefund(order, amount) {
  if (amount > order.total) {
    throw new Error('Refund exceeds order total');
  }
  return Math.round(amount * 100) / 100;
}

module.exports = { calculateRefund };
