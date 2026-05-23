# Documentacion del Proyecto

## 1. Descripcion del Proyecto

El proyecto consiste en un sistema web full stack para la gestion de inventario de pequenas empresas. Esta compuesto por un backend desarrollado con Java y Spring Boot, que expone una API REST en formato JSON, y un frontend desarrollado con React, que permite interactuar visualmente con las operaciones principales del inventario.

El backend permite registrar categorias, proveedores, productos y movimientos de entrada o salida de stock. Tambien valida reglas de negocio como SKU unico, stock no negativo y control de salidas para evitar retirar mas unidades de las disponibles. La informacion se persiste en una base de datos relacional, usando H2 para ejecucion local rapida y PostgreSQL para despliegue con Docker.

El frontend consume los endpoints REST del backend y presenta una interfaz para consultar metricas del inventario, buscar productos, crear categorias, registrar proveedores, crear productos y registrar movimientos de entrada o salida. Su estructura fue componentizada siguiendo buenas practicas de React, separando componentes visuales, formularios, servicios HTTP, utilidades y un hook encargado del estado de inventario.

La problematica abordada es el control manual o disperso del inventario en pequenos negocios, donde es comun perder trazabilidad de existencias, ventas, compras y alertas de bajo stock. La solucion busca centralizar la informacion, reducir errores operativos y entregar una base tecnica extensible para futuras funcionalidades.

### Componentes principales del sistema

- Backend Spring Boot: expone la API REST, aplica reglas de negocio y persiste datos.
- Frontend React: interfaz web para operar el inventario.
- Base de datos: H2 en local y PostgreSQL en Docker.
- Documentacion: README, guia tecnica, diagramas y pruebas de endpoints.
- Pruebas: JUnit y Mockito para validar reglas criticas del backend.

## 2. Elicitacion y Requisitos

### Requisitos funcionales

- RF01: Registrar categorias de productos.
- RF02: Registrar proveedores.
- RF03: Registrar productos con SKU, precio, stock inicial y stock minimo.
- RF04: Consultar el listado de productos.
- RF05: Consultar un producto por identificador.
- RF06: Actualizar la informacion general de un producto.
- RF07: Eliminar productos.
- RF08: Registrar movimientos de entrada de inventario.
- RF09: Registrar movimientos de salida de inventario.
- RF10: Consultar productos con stock bajo.
- RF11: Consultar el historial de movimientos de un producto.
- RF12: Responder errores de validacion en formato JSON.
- RF13: Visualizar productos, metricas y movimientos desde una interfaz React.
- RF14: Crear categorias, proveedores, productos y movimientos desde el frontend.
- RF15: Buscar productos por SKU, nombre, categoria o proveedor desde la interfaz.

### Requisitos no funcionales

- RNF01: La API debe usar arquitectura por capas.
- RNF02: La aplicacion debe exponer endpoints REST con JSON.
- RNF03: La persistencia debe realizarse con JPA y base de datos relacional.
- RNF04: El codigo debe aplicar principios SOLID y separacion de responsabilidades.
- RNF05: La aplicacion debe incluir pruebas unitarias con JUnit.
- RNF06: La aplicacion debe poder desplegarse con Docker.
- RNF07: La documentacion tecnica debe incluir endpoints, arquitectura y diagramas.
- RNF08: La API debe validar datos de entrada antes de procesarlos.
- RNF09: El frontend debe estar componentizado para facilitar mantenimiento.
- RNF10: La comunicacion frontend-backend debe realizarse mediante HTTP y JSON.
- RNF11: El backend debe permitir peticiones CORS desde el frontend local.
- RNF12: La estructura del repositorio debe separar backend, frontend y documentacion.

### Reglas de negocio

- RB01: No pueden existir dos categorias con el mismo nombre.
- RB02: No pueden existir dos proveedores con el mismo documento tributario.
- RB03: No pueden existir dos productos con el mismo SKU.
- RB04: El precio del producto debe ser mayor a cero.
- RB05: El stock inicial y el stock minimo no pueden ser negativos.
- RB06: Una salida de inventario no puede superar el stock disponible.
- RB07: Todo movimiento debe quedar registrado con producto, tipo, cantidad, fecha y motivo.
- RB08: Un producto esta en bajo stock cuando su stock actual es menor o igual al stock minimo.

## 3. Gestion del Proyecto con Scrum

### Roles

- Product Owner: Representante de una pequena empresa.
- Scrum Master: Estudiante responsable de facilitar el proceso.
- Equipo de desarrollo: Estudiante desarrollador.

### Product Backlog

| ID | Historia de usuario | Prioridad |
| --- | --- | --- |
| HU01 | Como administrador, quiero registrar productos para controlar el inventario. | Alta |
| HU02 | Como administrador, quiero registrar categorias para organizar productos. | Media |
| HU03 | Como administrador, quiero registrar proveedores para conocer el origen de los productos. | Media |
| HU04 | Como vendedor, quiero registrar salidas para descontar ventas del inventario. | Alta |
| HU05 | Como administrador, quiero registrar entradas para actualizar compras recibidas. | Alta |
| HU06 | Como administrador, quiero ver productos con bajo stock para planear reposiciones. | Alta |
| HU07 | Como administrador, quiero consultar movimientos para auditar el inventario. | Media |
| HU08 | Como usuario, quiero usar una interfaz web para operar el inventario sin llamar manualmente la API. | Alta |
| HU09 | Como usuario, quiero buscar productos en la tabla para encontrar informacion rapidamente. | Media |

### Sprint propuesto

| Sprint | Objetivo | Entregables |
| --- | --- | --- |
| Sprint 1 | Definir dominio y CRUD base | Entidades, repositorios, categorias, proveedores y productos |
| Sprint 2 | Implementar reglas de inventario | Entradas, salidas, bajo stock y validaciones |
| Sprint 3 | Calidad y despliegue | Pruebas JUnit, Docker, documentacion y pruebas en Postman |
| Sprint 4 | Interfaz web | Frontend React, formularios, tabla de productos, metricas y conexion con API |

### Definition of Done

- Endpoint implementado y probado.
- Respuesta JSON clara.
- Validaciones de entrada configuradas.
- Regla de negocio cubierta por servicio.
- Prueba unitaria en reglas criticas.
- Documentacion actualizada.
- Frontend conectado con la API y validado con build.

## 4. Caso de Uso

Actor principal: Administrador de inventario.

Caso de uso principal: Gestionar inventario.

Flujo basico:

1. El administrador ingresa al frontend React.
2. El sistema consulta la API REST y muestra productos, metricas y movimientos.
3. El administrador registra una categoria.
4. El administrador registra un proveedor.
5. El administrador registra un producto.
6. El sistema valida SKU, precio y existencias.
7. El administrador registra una entrada o salida.
8. El sistema actualiza el stock.
9. El administrador consulta productos con bajo stock e historial de movimientos.

Diagrama:

```mermaid
flowchart LR
    A[Administrador] --> B[Gestionar categorias]
    A --> C[Gestionar proveedores]
    A --> D[Gestionar productos]
    A --> E[Registrar movimiento]
    A --> F[Consultar bajo stock]
    A --> G[Consultar historial]
    A --> J[Usar frontend React]
    J --> B
    J --> C
    J --> D
    J --> E
    E --> H[Validar stock disponible]
    E --> I[Actualizar inventario]
```

## 5. Diagrama Entidad Relacion

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : clasifica
    SUPPLIER ||--o{ PRODUCT : suministra
    PRODUCT ||--o{ INVENTORY_MOVEMENT : registra

    CATEGORY {
        long id PK
        string name UK
        string description
    }

    SUPPLIER {
        long id PK
        string name
        string taxId UK
        string email
        string phone
    }

    PRODUCT {
        long id PK
        string sku UK
        string name
        decimal price
        int stock
        int minimumStock
        long categoryId FK
        long supplierId FK
    }

    INVENTORY_MOVEMENT {
        long id PK
        long productId FK
        string type
        int quantity
        datetime createdAt
        string reason
    }
```

## 6. Diseno Arquitectonico

La aplicacion usa una arquitectura cliente-servidor con separacion entre frontend, backend y base de datos.

### Backend

- Controller: recibe solicitudes HTTP y devuelve JSON.
- DTO: define contratos de entrada y salida.
- Service: contiene reglas de negocio.
- Repository: accede a la base de datos mediante Spring Data JPA.
- Model: representa entidades persistentes.
- Exception Handler: centraliza respuestas de error.
- Config: configura CORS y datos iniciales.

### Frontend

- App: organiza la pantalla principal.
- Components: renderizan tabla, metricas, formularios y mensajes.
- Hooks: encapsulan estado y casos de uso.
- Services: centralizan llamadas HTTP a la API REST.
- Utils: formatean valores y transforman formularios en payloads.
- Constants: definen estados iniciales reutilizables.

```mermaid
flowchart TB
    User[Usuario] --> Frontend[Frontend React]
    Frontend --> Services[Servicios HTTP]
    Services --> Controller[Controllers REST]
    Client[Postman / Insomnia] --> Controller
    Controller --> DTO[DTOs]
    Controller --> Service[Services]
    Service --> Repository[Repositories JPA]
    Repository --> DB[(H2 / PostgreSQL)]
    Service --> Model[Entities]
```

## 7. Diagrama de Componentes y Despliegue

### Componentes

```mermaid
flowchart LR
    UI[Frontend React]
    Hook[useInventory Hook]
    ApiClient[Inventory API Client]
    API[Gestion Inventario API]
    C1[CategoryController]
    C2[ProductController]
    C3[SupplierController]
    C4[InventoryMovementController]
    S1[CategoryService]
    S2[ProductService]
    S3[SupplierService]
    S4[InventoryMovementService]
    R[Spring Data Repositories]
    DB[(Database)]

    UI --> Hook
    Hook --> ApiClient
    ApiClient --> API
    API --> C1
    API --> C2
    API --> C3
    API --> C4
    C1 --> S1
    C2 --> S2
    C3 --> S3
    C4 --> S4
    S1 --> R
    S2 --> R
    S3 --> R
    S4 --> R
    R --> DB

## 8. Pruebas unitarias con JUnit

El backend incluye pruebas unitarias con JUnit 5 y Mockito para validar reglas de negocio críticas en los servicios.

- `ProductServiceTest`: asegura que no se puede crear un producto con SKU duplicado, que se guarda un producto con categoría y proveedor válidos, y que la búsqueda de producto inexistente lanza `ResourceNotFoundException`.
- `InventoryMovementServiceTest`: valida que una entrada (`IN`) incrementa el stock, que una salida (`OUT`) decrementa el stock, y que no se permite retirar más unidades de las disponibles.

La configuración de pruebas se basa en mocks de repositorios y servicios, lo que permite aislar la lógica de negocio y garantizar resultados deterministas.

### Ejecución de las pruebas

Desde el directorio `backend`:

```bash
mvn test
```

## 9. Desarrollo con principios SOLID, código limpio y refactorización

El proyecto sigue principios de diseño limpio y SOLID en el backend:

- Single Responsibility: cada capa tiene una responsabilidad clara (`Controller`, `Service`, `Repository`, `DTO`, `Model`).
- Open/Closed: los servicios pueden extenderse con nuevas reglas sin alterar la estructura existente.
- Liskov Substitution: las interfaces de repositorio son intercambiables gracias a Spring Data JPA.
- Interface Segregation: el controlador solo interactúa con DTOs y el servicio expone operaciones concretas.
- Dependency Inversion: las dependencias se inyectan mediante constructor en los controladores y servicios.

Se aplicaron prácticas de código limpio:

- Nombres descriptivos de clases y métodos.
- Validaciones de entrada con anotaciones de Bean Validation en los `record` DTO.
- Manejo centralizado de excepciones en `GlobalExceptionHandler`.
- Conversión clara entre entidad y DTO.
- Reglas de negocio expresadas en el servicio, no en el controlador.

## 10. Despliegue de la aplicación en Docker

La aplicación puede desplegarse con Docker Compose usando dos variantes de base de datos: PostgreSQL y MySQL.

El archivo principal es `docker-compose.yml` y define los servicios:

- `postgres`: contenedor PostgreSQL 16.
- `mysql`: contenedor MySQL 8.0.
- `api`: backend Spring Boot conectado a PostgreSQL en `jdbc:postgresql://postgres:5432/inventorydb`.
- `api-mysql`: backend Spring Boot conectado a MySQL en `jdbc:mysql://mysql:3306/inventorydb` con perfil `mysql`.

### Configuración MySQL

El servicio `mysql` se configura con:

- `MYSQL_DATABASE=inventorydb`
- `MYSQL_USER=inventory`
- `MYSQL_PASSWORD=inventory`
- `MYSQL_ROOT_PASSWORD=root`
- `command: --default-authentication-plugin=mysql_native_password`

El servicio `api-mysql` usa:

- `SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/inventorydb?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true`
- `SPRING_DATASOURCE_USERNAME=inventory`
- `SPRING_DATASOURCE_PASSWORD=inventory`
- `SPRING_DATASOURCE_DRIVER=com.mysql.cj.jdbc.Driver`
- `SPRING_PROFILES_ACTIVE=mysql`

### Despliegue completo

Desde la raíz del repositorio:

```bash
docker compose up --build
```

Esto levanta el backend y ambas bases de datos. Para ejecutar solo con MySQL:

```bash
docker compose up --build api-mysql mysql
```

## 11. Prueba del microservicio / Endpoint API REST en Postman o Insomnia

La API REST puede probarse directamente con herramientas como Postman o Insomnia.

### Endpoints principales

| Método | Endpoint | Descripción |
| --- | --- | --- |
| GET | `/api/categories` | Listar categorías |
| POST | `/api/categories` | Crear categoría |
| GET | `/api/suppliers` | Listar proveedores |
| POST | `/api/suppliers` | Crear proveedor |
| GET | `/api/products` | Listar productos |
| GET | `/api/products/{id}` | Consultar producto por ID |
| GET | `/api/products/low-stock` | Consultar productos con bajo stock |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/{id}` | Actualizar producto |
| DELETE | `/api/products/{id}` | Eliminar producto |
| POST | `/api/movements` | Registrar movimiento |
| GET | `/api/movements/product/{productId}` | Consultar historial por producto |

### Ejemplo de colección para Postman/Insomnia

1. Crear categoría: POST `/api/categories`
2. Crear proveedor: POST `/api/suppliers`
3. Crear producto: POST `/api/products`
4. Registrar entrada: POST `/api/movements`
5. Consultar productos: GET `/api/products`
6. Consultar bajo stock: GET `/api/products/low-stock`

### Ejemplo JSON de movimiento

```json
{
  "productId": 1,
  "type": "OUT",
  "quantity": 3,
  "reason": "Venta en mostrador"
}
```

## 12. Documentación del Proyecto

La documentación disponible en este proyecto incluye:

- `README.md`: guía principal de instalación, ejecución, tecnologías y endpoints.
- `docs/documentacion-proyecto.md`: documentación académica y técnica detallada.
- `backend/src/main/resources/application-mysql.properties`: configuración específica para MySQL.
- `docker-compose.yml`: despliegue de Docker para PostgreSQL y MySQL.
- Swagger/OpenAPI disponible en `http://localhost:8080/swagger-ui.html`.

## 13. Documentación técnica del proyecto

### Tecnologías usadas

- Java 25
- Spring Boot 3.3.5
- Spring Web
- Spring Data JPA
- Bean Validation
- MySQL 8.0 y PostgreSQL 16
- H2 para desarrollo local
- SpringDoc OpenAPI
- JUnit 5 y Mockito
- React 18 con Vite
- Docker y Docker Compose

### Configuración de la base de datos MySQL

En `backend/src/main/resources/application-mysql.properties` se define la configuración de MySQL:

- `spring.datasource.url`: url de la base de datos MySQL
- `spring.datasource.username`: usuario `inventory`
- `spring.datasource.password`: contraseña `inventory`
- `spring.datasource.driver-class-name`: `com.mysql.cj.jdbc.Driver`
- `spring.jpa.database-platform`: `org.hibernate.dialect.MySQL8Dialect`

### Arquitectura del backend

El backend sigue una arquitectura en capas:

- Presentación: `controller` procesa solicitudes HTTP.
- Aplicación: `service` contiene lógica de negocio y validaciones.
- Persistencia: `repository` comunica con la base de datos.
- Dominio: `model` representa las entidades JPA.
- DTO: `dto` define los contratos JSON entre cliente y servidor.
- Excepciones: `exception` maneja errores de negocio y validación.

### Desarrollo y calidad

- El código está separado en capas con responsabilidades bien definidas.
- Las entidades JPA `Product`, `Category`, `Supplier` e `InventoryMovement` modelan el dominio.
- Los servicios implementan las reglas de negocio y validaciones, manteniendo los controladores ligeros.
- Se utiliza `@Transactional` en servicios para garantizar consistencia de datos.
- La validación de entrada se realiza con anotaciones de Java Bean Validation.

### Despliegue y prueba

- Docker Compose despliega el backend y las bases de datos PostgreSQL/MySQL.
- El archivo `docker-compose.yml` permite ejecutar el backend con `api` o `api-mysql`.
- La API puede comprobarse con Swagger, Postman o Insomnia.
- Las pruebas unitarias validan la lógica crítica de inventario y producto.

### Observaciones de MySQL

- El perfil `mysql` habilita `application-mysql.properties`.
- Se usa `mysql-connector-j` en `pom.xml` y el dialecto `MySQL8Dialect`.
- El contenedor `api-mysql` expone el backend en `localhost:8081` para diferenciarlo del API con PostgreSQL.
- MySQL se puede usar en local configurando variables de entorno y activando el perfil `mysql`.

---

Con esto se cubren todos los puntos solicitados: descripción, requisitos, Scrum, casos de uso, ER, arquitectura, componentes, pruebas, SOLID, Docker, pruebas de API, documentación general y técnica.
```

### Despliegue

```mermaid
flowchart LR
    User[Usuario] --> Browser[Navegador: React 5173]
    Browser --> ApiContainer[Spring Boot API:8080]
    Tester[Postman o Insomnia] --> ApiContainer
    ApiContainer --> DbContainer[Docker container: postgres:5432]
    DbContainer --> Volume[(postgres-data)]
```

## 8. Pruebas Unitarias con JUnit

Las pruebas se ubican en `backend/src/test/java`. Se cubren reglas como:

- Entrada de inventario incrementa el stock.
- Salida de inventario disminuye el stock.
- Salida mayor al stock disponible genera error de negocio.
- Producto con SKU repetido no se puede crear.
- Producto inexistente genera error.

Comando:

```bash
mvn test
```

## 9. Principios SOLID, Codigo Limpio y Refactorizacion

### Backend

- Responsabilidad unica: controladores, servicios, repositorios y DTOs tienen funciones separadas.
- Abierto/cerrado: las reglas de inventario pueden extenderse desde servicios sin modificar controladores.
- Inversion de dependencias: los servicios dependen de interfaces de repositorio.
- Codigo limpio: nombres descriptivos, DTOs inmutables con records y manejo centralizado de excepciones.
- Refactorizacion aplicada: la transformacion entidad-respuesta esta encapsulada en servicios.

### Frontend

- Responsabilidad unica: cada componente React tiene una funcion concreta.
- Separacion UI-logica: `useInventory` concentra estado y operaciones, mientras los componentes renderizan.
- Separacion infraestructura-dominio: `services/inventoryApi.js` centraliza las llamadas HTTP.
- Reutilizacion: `TextField`, `SelectField`, `FormPanel` y `StatusMessage` evitan duplicacion.
- Codigo limpio: nombres descriptivos, estructura por carpetas y funciones pequenas.
- Refactorizacion aplicada: el archivo principal fue dividido en componentes, hook, servicios, constantes y utilidades.

## 10. Despliegue en Docker

El backend incluye `backend/Dockerfile` y la raiz del repositorio incluye `docker-compose.yml`.

```bash
docker compose up --build
```

La API quedara disponible en `http://localhost:8080`. El frontend se ejecuta localmente con Vite en `http://127.0.0.1:5173` y consume la API mediante CORS.

## 11. Prueba del Microservicio en Postman o Insomnia

Orden recomendado:

1. Crear categoria.
2. Crear proveedor.
3. Crear producto.
4. Registrar entrada.
5. Registrar salida.
6. Consultar productos con bajo stock.
7. Consultar historial de movimientos.

Ver guia completa en `docs/postman-insomnia.md`.

## 12. Documentacion del Proyecto

La documentacion funcional incluye descripcion, requisitos, reglas de negocio, Scrum, casos de uso y diagramas. La documentacion tecnica incluye tecnologias, arquitectura backend/frontend, endpoints, pruebas, despliegue y guia de ejecucion.

## 13. Documentacion Tecnica

### Endpoints

| Metodo | Endpoint | Uso |
| --- | --- | --- |
| GET | `/api/products` | Listar productos |
| POST | `/api/products` | Crear producto |
| PUT | `/api/products/{id}` | Actualizar producto |
| DELETE | `/api/products/{id}` | Eliminar producto |
| POST | `/api/movements` | Registrar entrada o salida |
| GET | `/api/products/low-stock` | Consultar bajo stock |

### Estructura tecnica del repositorio

```text
backend/   API REST Spring Boot
frontend/  Aplicacion React
docs/      Documentacion del proyecto
```

### Ejecucion local

Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

### Codigos de respuesta

- 200 OK: consulta exitosa.
- 201 Created: recurso creado.
- 204 No Content: eliminacion exitosa.
- 400 Bad Request: error de validacion o regla de negocio.
- 404 Not Found: recurso no encontrado.

## 14. Sustentacion del Proyecto

Puntos clave para exponer:

- La problematica es controlar inventario en pequenos negocios.
- La solucion usa API REST con Spring Boot y JSON.
- Se agrego un frontend React para operar la API desde una interfaz web.
- El modelo se centra en productos, categorias, proveedores y movimientos.
- La regla mas importante es impedir salidas sin stock suficiente.
- Scrum se refleja en historias de usuario, sprints y entregables.
- Docker permite desplegar la API y PostgreSQL de forma reproducible.
- JUnit valida las reglas criticas del dominio.
- La componentizacion del frontend facilita mantenimiento, lectura y futuras mejoras.
