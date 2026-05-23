# Guia de Pruebas en Postman o Insomnia

Base URL:

```text
http://localhost:8080
```

## 1. Listar datos iniciales

```http
GET /api/products
```

## 2. Crear categoria

```http
POST /api/categories
Content-Type: application/json
```

```json
{
  "name": "Bebidas",
  "description": "Productos para venta en tienda"
}
```

## 3. Crear proveedor

```http
POST /api/suppliers
Content-Type: application/json
```

```json
{
  "name": "Distribuidora Norte",
  "taxId": "901222333-4",
  "email": "contacto@distribuidoranorte.com",
  "phone": "3005557788"
}
```

## 4. Crear producto

Usa los IDs retornados al crear categoria y proveedor.

```http
POST /api/products
Content-Type: application/json
```

```json
{
  "sku": "BEB-001",
  "name": "Agua 600ml",
  "price": 2500,
  "stock": 24,
  "minimumStock": 6,
  "categoryId": 1,
  "supplierId": 1
}
```

## 5. Registrar entrada

```http
POST /api/movements
Content-Type: application/json
```

```json
{
  "productId": 1,
  "type": "IN",
  "quantity": 10,
  "reason": "Compra a proveedor"
}
```

## 6. Registrar salida

```http
POST /api/movements
Content-Type: application/json
```

```json
{
  "productId": 1,
  "type": "OUT",
  "quantity": 3,
  "reason": "Venta en mostrador"
}
```

## 7. Probar regla de stock insuficiente

```http
POST /api/movements
Content-Type: application/json
```

```json
{
  "productId": 1,
  "type": "OUT",
  "quantity": 9999,
  "reason": "Prueba de validacion"
}
```

Respuesta esperada: `400 Bad Request`.

## 8. Consultar bajo stock

```http
GET /api/products/low-stock
```

## 9. Consultar movimientos por producto

```http
GET /api/movements/product/1
```
