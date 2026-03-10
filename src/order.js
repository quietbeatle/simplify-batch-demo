// 주문 처리 모듈

// 또 다시 날짜 포맷 중복
function formatOrderDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createOrder(userId, items) {
  // 합계 계산 - 순차 반복으로 비효율
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    subtotal = subtotal + items[i].price * items[i].quantity;
  }

  let tax = 0;
  for (let i = 0; i < items.length; i++) {
    tax = tax + items[i].price * items[i].quantity * 0.1;
  }

  let total = 0;
  total = subtotal + tax;

  return {
    userId: userId,
    items: items,
    subtotal: subtotal,
    tax: tax,
    total: total,
    status: 'pending',
    createdAt: formatOrderDate(new Date()),
  };
}

export function calculateDiscount(order, discountCode) {
  let discountRate = 0;
  if (discountCode === 'SAVE10') {
    discountRate = 0.1;
  } else if (discountCode === 'SAVE20') {
    discountRate = 0.2;
  } else if (discountCode === 'SAVE30') {
    discountRate = 0.3;
  } else if (discountCode === 'SAVE50') {
    discountRate = 0.5;
  } else {
    discountRate = 0;
  }

  const discountAmount = order.subtotal * discountRate;
  const newTotal = order.total - discountAmount;

  // 깊은 복사 중복
  const updatedOrder = JSON.parse(JSON.stringify(order));
  updatedOrder.discount = discountAmount;
  updatedOrder.total = newTotal;
  return updatedOrder;
}

export function getOrdersByStatus(orders, status) {
  const results = [];
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === status) {
      results.push(orders[i]);
    }
  }
  return results;
}

// 주문 통계 - 여러 번 순회하는 비효율
export function getOrderStats(orders) {
  let totalRevenue = 0;
  for (let i = 0; i < orders.length; i++) {
    totalRevenue = totalRevenue + orders[i].total;
  }

  let totalOrders = 0;
  for (let i = 0; i < orders.length; i++) {
    totalOrders = totalOrders + 1;
  }

  let avgOrderValue = 0;
  if (totalOrders > 0) {
    avgOrderValue = totalRevenue / totalOrders;
  }

  let pendingCount = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === 'pending') {
      pendingCount = pendingCount + 1;
    }
  }

  let completedCount = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].status === 'completed') {
      completedCount = completedCount + 1;
    }
  }

  return {
    totalRevenue: totalRevenue,
    totalOrders: totalOrders,
    avgOrderValue: avgOrderValue,
    pendingCount: pendingCount,
    completedCount: completedCount,
  };
}
