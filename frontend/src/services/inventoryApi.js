import { apiRequest } from './httpClient';

export const inventoryApi = {
  getProducts: () => apiRequest('/products'),
  getCategories: () => apiRequest('/categories'),
  getSuppliers: () => apiRequest('/suppliers'),
  getMovementsByProduct: (productId) => apiRequest(`/movements/product/${productId}`),

  createCategory: (category) =>
    apiRequest('/categories', { method: 'POST', body: JSON.stringify(category) }),

  createSupplier: (supplier) =>
    apiRequest('/suppliers', { method: 'POST', body: JSON.stringify(supplier) }),

  createProduct: (product) =>
    apiRequest('/products', { method: 'POST', body: JSON.stringify(product) }),

  createMovement: (movement) =>
    apiRequest('/movements', { method: 'POST', body: JSON.stringify(movement) }),
};
