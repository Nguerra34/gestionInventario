import { useCallback, useEffect, useMemo, useState } from 'react';

import { emptyCategory, emptyMovement, emptyProduct, emptySupplier } from '../constants/forms';
import { inventoryApi } from '../services/inventoryApi';
import { toMovementPayload, toProductPayload } from '../utils/inventoryMappers';

export function useInventory() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [movements, setMovements] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [productForm, setProductForm] = useState(emptyProduct);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [supplierForm, setSupplierForm] = useState(emptySupplier);
  const [movementForm, setMovementForm] = useState(emptyMovement);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [loading, setLoading] = useState(false);

  const metrics = useMemo(() => {
    const totalStock = products.reduce((sum, product) => sum + Number(product.stock), 0);
    const lowStock = products.filter((product) => product.lowStock).length;
    const inventoryValue = products.reduce(
      (sum, product) => sum + Number(product.price) * Number(product.stock),
      0,
    );

    return { totalProducts: products.length, totalStock, lowStock, inventoryValue };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return products;

    return products.filter((product) =>
      [product.sku, product.name, product.category?.name, product.supplier?.name]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(normalizedQuery)),
    );
  }, [products, query]);

  const loadData = useCallback(
    async (productId = selectedProductId) => {
      setLoading(true);
      try {
        const [nextProducts, nextCategories, nextSuppliers] = await Promise.all([
          inventoryApi.getProducts(),
          inventoryApi.getCategories(),
          inventoryApi.getSuppliers(),
        ]);

        setProducts(nextProducts);
        setCategories(nextCategories);
        setSuppliers(nextSuppliers);

        const activeId = productId || nextProducts[0]?.id || '';
        setSelectedProductId(activeId);
        setMovementForm((current) => ({ ...current, productId: activeId }));

        if (activeId) {
          setMovements(await inventoryApi.getMovementsByProduct(activeId));
        } else {
          setMovements([]);
        }

        setStatus({ type: 'success', message: 'Inventario actualizado' });
      } catch (error) {
        setStatus({ type: 'error', message: error.message });
      } finally {
        setLoading(false);
      }
    },
    [selectedProductId],
  );

  useEffect(() => {
    loadData();
  }, []);

  async function runAction(action, afterSuccess) {
    setStatus({ type: 'idle', message: '' });
    try {
      await action();
      await afterSuccess();
      setStatus({ type: 'success', message: 'Operacion realizada correctamente' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  }

  async function createCategory() {
    await runAction(() => inventoryApi.createCategory(categoryForm), () => {
      setCategoryForm(emptyCategory);
      return loadData();
    });
  }

  async function createSupplier() {
    await runAction(() => inventoryApi.createSupplier(supplierForm), () => {
      setSupplierForm(emptySupplier);
      return loadData();
    });
  }

  async function createProduct() {
    await runAction(() => inventoryApi.createProduct(toProductPayload(productForm)), () => {
      setProductForm(emptyProduct);
      return loadData();
    });
  }

  async function createMovement() {
    const payload = toMovementPayload(movementForm);
    await runAction(() => inventoryApi.createMovement(payload), async () => {
      setMovementForm({ ...emptyMovement, productId: payload.productId, type: movementForm.type });
      await loadData(payload.productId);
    });
  }

  async function selectProduct(productId) {
    setSelectedProductId(productId);
    setMovementForm((current) => ({ ...current, productId }));
    try {
      setMovements(await inventoryApi.getMovementsByProduct(productId));
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  }

  return {
    categories,
    categoryForm,
    createCategory,
    createMovement,
    createProduct,
    createSupplier,
    filteredProducts,
    loading,
    loadData,
    metrics,
    movementForm,
    movements,
    productForm,
    products,
    query,
    selectedProductId,
    selectProduct,
    setCategoryForm,
    setMovementForm,
    setProductForm,
    setQuery,
    setSupplierForm,
    status,
    supplierForm,
    suppliers,
  };
}
