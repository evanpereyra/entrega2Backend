# Productos API con WebSockets

Este proyecto es una API REST para gestión de productos y carritos de compras, implementada con Express.js, Handlebars y Socket.io para comunicación en tiempo real.

## Características

- **API REST** para productos y carritos
- **Vistas con Handlebars** para interfaz web
- **WebSockets con Socket.io** para actualizaciones en tiempo real
- **Gestión de productos** con operaciones CRUD completas
- **Sistema de carritos** para agregar productos

## Tecnologías Utilizadas

- Node.js
- Express.js
- Handlebars (motor de plantillas)
- Socket.io (WebSockets)
- JavaScript (ES6+)

## Estructura del Proyecto

```
src/
├── app.js                 # Servidor principal con Socket.io
├── dao/
│   ├── ProductManager.js  # Gestión de productos
│   ├── CartManager.js     # Gestión de carritos
│   ├── lecturaProducts.js # Lectura de archivos JSON
│   └── escritura.js       # Escritura de archivos JSON
├── router/
│   ├── productRouter.js   # Rutas de productos
│   └── cartRouter.js      # Rutas de carritos
└── views/
    ├── layouts/
    │   └── main.hbs       # Layout principal
    ├── home.hbs           # Vista home con lista de productos
    └── realTimeProducts.hbs # Vista con WebSockets
public/
└── prod.js               # Cliente JavaScript para WebSockets
api/
├── products.json         # Base de datos de productos
└── carts.json           # Base de datos de carritos
```

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd entrega2
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el servidor:
```bash
node src/app.js
```

El servidor se ejecutará en `http://localhost:8080`

## Endpoints de la API

### Productos

- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:pid` - Obtener producto por ID
- `POST /api/products` - Crear nuevo producto
- `PUT /api/products/:pid` - Actualizar producto
- `DELETE /api/products/:pid` - Eliminar producto

### Carritos

- `GET /api/carts/:cid` - Obtener carrito por ID
- `POST /api/carts` - Crear nuevo carrito
- `POST /api/carts/:cid/product/:pid` - Agregar producto al carrito

## Vistas Web

- `/` - Página principal con lista de productos
- `/realtimeproducts` - Gestión de productos en tiempo real con WebSockets

## WebSockets

El proyecto incluye comunicación en tiempo real mediante Socket.io:

- **Conexión**: Los clientes se conectan automáticamente
- **Eventos**:
  - `newProduct` - Crear nuevo producto
  - `deleteProduct` - Eliminar producto
  - `products` - Actualizar lista de productos
  - `productAdded` - Confirmación de producto agregado
  - `productDeleted` - Confirmación de producto eliminado

## Funcionalidades

### Gestión de Productos
- Crear productos con validación de campos obligatorios
- Listar productos con información completa
- Actualizar productos existentes
- Eliminar productos con confirmación
- Validación de códigos únicos

### Sistema de Carritos
- Crear carritos vacíos
- Agregar productos a carritos
- Validación de stock disponible
- Gestión de cantidades

### Interfaz Web
- Vista responsive con Bootstrap
- Formularios de creación de productos
- Actualizaciones en tiempo real
- Confirmaciones de operaciones

## Estructura de Datos

### Producto
```json
{
  "id": 1,
  "title": "Nombre del producto",
  "description": "Descripción del producto",
  "price": 100.50,
  "code": "PROD001",
  "stock": 10,
  "status": true,
  "category": "Categoría",
  "thumbnail": "url-de-imagen"
}
```

### Carrito
```json
{
  "cid": 1,
  "productos": [
    {
      "product": 1,
      "quantity": 2
    }
  ]
}
```

## Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear un Pull Request

## Licencia

Este proyecto está bajo la Licencia ISC.
