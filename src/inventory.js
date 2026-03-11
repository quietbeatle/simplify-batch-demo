// 재고 관리 모듈
import { logger } from './logger.js';

export function checkStock(productId, quantity) {
  logger.info('Checking stock for product:', productId);

  // 재고 시뮬레이션
  const stock = {
    'PROD-001': 100,
    'PROD-002': 50,
    'PROD-003': 0,
    'PROD-004': 25,
  };

  const available = stock[productId] || 0;
  logger.info('Available stock:', available);

  if (available >= quantity) {
    logger.info('Stock check passed');
    return { available: true, remaining: available - quantity };
  } else {
    logger.info('Insufficient stock');
    return { available: false, remaining: available };
  }
}

export function updateStock(productId, change) {
  logger.info('Updating stock for product:', productId);
  logger.info('Stock change:', change);

  // 업데이트 시뮬레이션
  const result = {
    productId: productId,
    change: change,
    updatedAt: new Date().toISOString(),
  };

  logger.info('Stock updated:', result);
  return result;
}

export function getStockReport() {
  logger.info('Generating stock report');

  const report = {
    totalProducts: 4,
    outOfStock: 1,
    lowStock: 1,
    generatedAt: new Date().toISOString(),
  };

  logger.info('Stock report generated:', report);
  return report;
}
