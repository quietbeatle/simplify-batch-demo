// 결제 처리 모듈
import { logger } from './logger.js';

export function processPayment(order, paymentMethod) {
  logger.info('Processing payment for order:', order.userId);

  if (!order || !order.total) {
    logger.error('Error: Invalid order');
    return { success: false, error: 'Invalid order' };
  }

  if (order.total <= 0) {
    logger.error('Error: Order total must be positive');
    return { success: false, error: 'Invalid total' };
  }

  logger.info('Payment method:', paymentMethod);
  logger.info('Amount:', order.total);

  // 결제 시뮬레이션
  const result = {
    success: true,
    transactionId: 'TXN-' + Date.now(),
    amount: order.total,
    method: paymentMethod,
  };

  logger.info('Payment successful:', result.transactionId);
  return result;
}

export function refundPayment(transactionId, amount) {
  logger.info('Processing refund for transaction:', transactionId);
  logger.info('Refund amount:', amount);

  const result = {
    success: true,
    refundId: 'REF-' + Date.now(),
    originalTransaction: transactionId,
    amount: amount,
  };

  logger.info('Refund successful:', result.refundId);
  return result;
}
