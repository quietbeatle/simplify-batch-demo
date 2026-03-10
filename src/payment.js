// 결제 처리 모듈

export function processPayment(order, paymentMethod) {
  console.log('Processing payment for order:', order.userId);

  if (!order || !order.total) {
    console.log('Error: Invalid order');
    return { success: false, error: 'Invalid order' };
  }

  if (order.total <= 0) {
    console.log('Error: Order total must be positive');
    return { success: false, error: 'Invalid total' };
  }

  console.log('Payment method:', paymentMethod);
  console.log('Amount:', order.total);

  // 결제 시뮬레이션
  const result = {
    success: true,
    transactionId: 'TXN-' + Date.now(),
    amount: order.total,
    method: paymentMethod,
  };

  console.log('Payment successful:', result.transactionId);
  return result;
}

export function refundPayment(transactionId, amount) {
  console.log('Processing refund for transaction:', transactionId);
  console.log('Refund amount:', amount);

  const result = {
    success: true,
    refundId: 'REF-' + Date.now(),
    originalTransaction: transactionId,
    amount: amount,
  };

  console.log('Refund successful:', result.refundId);
  return result;
}
