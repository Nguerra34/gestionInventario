# Gestion de Inventario para Pequenas Empresas

Sistema web full stack para la gestion de inventario de pequenas empresas. El proyecto esta compuesto por un backend con API REST en Spring Boot y un frontend en React que consume la API para administrar productos, categorias, proveedores y movimientos de inventario.

La solucion permite controlar existencias, registrar entradas y salidas, identificar productos con bajo stock y consultar informacion operativa desde una interfaz web sencilla.

## Alcance

El sistema cubre:

- Registro y consulta de categorias.
- Registro y consulta de proveedores.
- Registro, consulta, actualizacion y eliminacion de productos.
- Registro de entradas y salidas de inventario.
- Validacion de stock disponible antes de realizar salidas.
- Consulta de productos con bajo stock.
- Historial de movimientos por producto.
- Interfaz React para operar el inventario.
- Documentacion Swagger/OpenAPI para probar la API.
- Pruebas unitarias con JUnit y Mockito.
- Despliegue con Docker para backend y PostgreSQL.

## Tecnologias

Backend:

- Java 21
- Spring Boot 3.3.5
- Spring Web
- Spring Data JPA
- Bean Validation
- H2 para ejecucion local rapida
- PostgreSQL para despliegue con Docker
- MySQL para despliegue con Docker
- JUnit 5 y Mockito
- OpenAPI/Swagger

Frontend:

- React 18
- Vite
- JavaScript
- CSS modular por estructura de componentes
- Lucide React para iconos
- Fetch API para consumir el backend

DevOps:

- Docker
- Docker Compose
- Maven
- npm

## Estructura

```text
Gestion-inventario/
  backend/                 API REST con Spring Boot
  frontend/                Aplicacion web con React
  docs/                    Documentacion academica y tecnica
  docker-compose.yml       Despliegue de API y PostgreSQL
  README.md                Guia principal del proyecto
```

## Estructura del Backend

```text
backend/src/main/java/com/example/inventory/
  config/        Configuracion CORS y datos iniciales
  controller/    Endpoints REST
  dto/           Objetos de entrada y salida JSON
  exception/     Manejo centralizado de errores
  model/         Entidades JPA
  repository/    Acceso a datos con Spring Data JPA
  service/       Reglas de negocio
```

## Estructura del Frontend

```text
frontend/src/
  App.jsx                         Orquestacion de la pantalla principal
  main.jsx                        Punto de entrada de React
  components/common/              Componentes reutilizables
  components/forms/               Formularios de negocio
  components/inventory/           Tabla, metricas y movimientos
  hooks/useInventory.js           Estado y casos de uso del inventario
  services/                       Cliente HTTP y llamadas a la API
  utils/                          Formateadores y mapeadores
  constants/                      Estados iniciales de formularios
```

## Ejecutar el Proyecto

Levanta primero el backend y luego el frontend.

### Backend

Desde la raiz del repositorio:

```bash
cd backend
mvn spring-boot:run
```

La API queda disponible en:

```text
http://localhost:8080
```

Swagger UI:

```text
http://localhost:8080/swagger-ui.html
```

Consola H2:

```text
http://localhost:8080/h2-console
```

Datos de H2:

```text
JDBC URL: jdbc:h2:mem:inventorydb
User: sa
Password:
```

### Frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

La aplicacion web queda disponible en:

```text
http://127.0.0.1:5173
```

El frontend consume por defecto:

```text
http://localhost:8080/api
```

## Ejecutar con Docker

Desde la raiz:

```bash
docker compose up --build
```

Esto levanta:

- `api`: backend Spring Boot con PostgreSQL en el puerto `8080`.
- `postgres`: base de datos PostgreSQL en el puerto `5432`.
- `api-mysql`: backend Spring Boot con MySQL en el puerto `8081`.
- `mysql`: base de datos MySQL en el puerto `3306`.

### Usar MySQL en lugar de PostgreSQL

Para ejecutar solo con MySQL:

```bash
docker compose up --build api-mysql mysql
```

O levantar localmente el backend con MySQL:

```bash
cd backend
SPRING_DATASOURCE_URL="jdbc:mysql://localhost:3306/inventorydb?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true" \
SPRING_DATASOURCE_USERNAME="inventory" \
SPRING_DATASOURCE_PASSWORD="inventory" \
SPRING_DATASOURCE_DRIVER="com.mysql.cj.jdbc.Driver" \
mvn spring-boot:run -Dspring-boot.run.arguments="--spring.profiles.active=mysql"
```

MySQL disponible en:

```text
http://localhost:3306
Usuario: inventory
Contraseña: inventory
Base de datos: inventorydb
```

## Endpoints Principales

| Metodo | Endpoint | Descripcion |
| --- | --- | --- |
| GET | `/api/categories` | Listar categorias |
| POST | `/api/categories` | Crear categoria |
| GET | `/api/suppliers` | Listar proveedores |
| POST | `/api/suppliers` | Crear proveedor |
| GET | `/api/products` | Listar productos |
| GET | `/api/products/{id}` | Consultar producto por ID |
| GET | `/api/products/low-stock` | Consultar productos con bajo stock |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/{id}` | Actualizar producto |
| DELETE | `/api/products/{id}` | Eliminar producto |
| POST | `/api/movements` | Registrar entrada o salida |
| GET | `/api/movements/product/{productId}` | Consultar movimientos por producto |

## Ejemplos JSON

Crear categoria:

```json
{
  "name": "Bebidas",
  "description": "Productos liquidos para venta"
}
```

Crear proveedor:

```json
{
  "name": "Distribuidora Norte",
  "taxId": "901222333-4",
  "email": "contacto@distribuidoranorte.com",
  "phone": "3005557788"
}
```

Crear producto:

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

Registrar salida:

```json
{
  "productId": 1,
  "type": "OUT",
  "quantity": 3,
  "reason": "Venta en mostrador"
}
```

## Pruebas

Backend:

```bash
cd backend
mvn test
```

Frontend:

```bash
cd frontend
npm run build
```

## Principios Aplicados

- Separacion de responsabilidades entre backend, frontend y documentacion.
- Arquitectura por capas en Spring Boot.
- DTOs para no exponer directamente entidades JPA.
- Servicios dedicados a reglas de negocio.
- Componentizacion en React por responsabilidad.
- Hook `useInventory` para separar estado y casos de uso de la UI.
- Servicios frontend para centralizar llamadas HTTP.
- Validaciones en backend con Bean Validation.
- Manejo centralizado de errores JSON.

## Documentacion

- [Documentacion academica y tecnica](docs/documentacion-proyecto.md)
- [Guia de pruebas en Postman o Insomnia](docs/postman-insomnia.md)

## Sustentacion

El proyecto demuestra el desarrollo de un sistema full stack basado en una problematica real de pequenas empresas: controlar inventario y evitar errores por registros manuales. El backend ofrece una API REST documentada, validada y probada; el frontend permite interactuar con la API desde una interfaz visual; y Docker facilita el despliegue reproducible del backend con PostgreSQL.
