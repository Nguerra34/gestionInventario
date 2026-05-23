export function toProductPayload(productForm) {
  return {
    ...productForm,
    price: Number(productForm.price),
    stock: Number(productForm.stock),
    minimumStock: Number(productForm.minimumStock),
    categoryId: Number(productForm.categoryId),
    supplierId: Number(productForm.supplierId),
  };
}

export function toMovementPayload(movementForm) {
  return {
    ...movementForm,
    productId: Number(movementForm.productId),
    quantity: Number(movementForm.quantity),
  };
}
