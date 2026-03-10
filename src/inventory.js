// 재고 관리 모듈

export function checkStock(productId, quantity) {
  console.log('Checking stock for product:', productId);

  // 재고 시뮬레이션
  const stock = {
    'PROD-001': 100,
    'PROD-002': 50,
    'PROD-003': 0,
    'PROD-004': 25,
  };

  const available = stock[productId] || 0;
  console.log('Available stock:', available);

  if (available >= quantity) {
    console.log('Stock check passed');
    return { available: true, remaining: available - quantity };
  } else {
    console.log('Insufficient stock');
    return { available: false, remaining: available };
  }
}

export function updateStock(productId, change) {
  console.log('Updating stock for product:', productId);
  console.log('Stock change:', change);

  // 업데이트 시뮬레이션
  const result = {
    productId: productId,
    change: change,
    updatedAt: new Date().toISOString(),
  };

  console.log('Stock updated:', result);
  return result;
}

export function getStockReport() {
  console.log('Generating stock report');

  const report = {
    totalProducts: 4,
    outOfStock: 1,
    lowStock: 1,
    generatedAt: new Date().toISOString(),
  };

  console.log('Stock report generated:', report);
  return report;
}
