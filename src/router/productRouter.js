const ProductManager = require('../dao/ProductManager.js');

const Router=require('express').Router;
const router=Router()


const pm = new ProductManager(); 

console.log(pm)

router.get("/", (req, res)=>{
    try {
        const products = pm.getProducts();
        if (!products || products.length === 0) {
            return res.status(404).json({
                error: "No se encontraron productos",
                message: "No hay productos disponibles en el inventario"
            });
        }
        res.json({
            data: products,
            total: products.length
        });
    } catch (error) {
        res.status(500).json({
            error: "Error interno del servidor",
            message: "No se pudieron obtener los productos",
            details: error.message
        });
    }
})

// traer un producto por id; 
router.get("/:pid", (req,res)=>{
    try {
        const pid = req.params.pid;
        
        if (!pid) {
            return res.status(400).json({
                error: "ID de producto inválido",
                message: "El ID del producto debe ser un número válido"
            });
        }

        const prod = pm.getProductsById(pid);
        
        if (!prod || prod === "not Found") {
            return res.status(404).json({
                error: "Producto no encontrado",
                message: `No se encontró un producto con ID ${pid}`
            });
        }

        res.json({
            data: prod,
            message: "Producto encontrado exitosamente"
        });
    } catch (error) {
        res.status(500).json({
            error: "Error interno del servidor",
            message: "No se pudo obtener el producto",
            details: error.message
        });
    }
})


// agregar un nuevo producto con los siguientes campos
             
router.post("/", (request, response)=>{
    try {
        const p = request.body;
        
        // Validar que se envíe un body
        if (!p || Object.keys(p).length === 0) {
            return response.status(400).json({
                error: "Datos de producto faltantes",
                message: "Se requieren los datos del producto en el body de la petición"
            });
        }
        
        const requiredFields = ['title', 'description', 'price', 'code', 'stock','status', 'category'];
        const missingFields = requiredFields.filter(field => !p[field]);
        
        if (missingFields.length > 0) {
            return response.status(400).json({
                error: "Campos obligatorios faltantes",
                message: `Los siguientes campos son requeridos: ${missingFields.join(', ')}`
            });
        }

        
        if (typeof p.price !== 'number' || p.price <= 0) {
            return response.status(400).json({
                error: "Precio inválido",
                message: "El precio debe ser un número mayor a 0"
            });
        }

        if (typeof p.stock !== 'number' || p.stock < 0) {
            return response.status(400).json({
                error: "Stock inválido",
                message: "El stock debe ser un número mayor o igual a 0"
            });
        }

        const result = pm.addProducto(p);
     

        if (!result || typeof result === "string") {
            return response.status(409).json({
                error: "Error al agregar producto",
                message: result || "No se pudo agregar el producto"
            });
        }

        response.status(201).json({
            success: true,
            message: 'Producto agregado exitosamente',
            data: result
        });
    } catch (error) {
        response.status(500).json({
            error: "Error interno del servidor",
            message: "No se pudo agregar el producto",
            details: error.message
        });
    }
})



/* 
  actualizar un producto por los campos enviados desde el body.
*/


router.put("/:pid", (request,response)=>{
    try {
        const pid = request.params.pid;
        const prod = request.body;

        // Validar que el ID sea un número válido
        if (!pid) {
            return response.status(400).json({
                error: "ID de producto inválido",
                message: "El ID del producto debe ser un número válido"
            });
        }

        // Validar que se envíe un body con datos
        if (!prod || Object.keys(prod).length == 0) {
            return response.status(400).json({
                error: "Datos de actualización faltantes",
                message: "Se requieren los datos a actualizar en el body de la petición"
            });
        }

        
        const existingProduct = pm.getProductsById(pid);
        if (!existingProduct) {
            return response.status(404).json({
                error: "Producto no encontrado",
                message: `No se encontró un producto con ID ${pid} para actualizar`
            });
        }

        
        if (prod.price !== undefined && (typeof prod.price !== 'number' || prod.price <= 0)) {
            return response.status(400).json({
                error: "Precio inválido",
                message: "El precio debe ser un número mayor a 0"
            });
        }

        if (prod.stock !== undefined && (typeof prod.stock !== 'number' || prod.stock < 0)) {
            return response.status(400).json({
                error: "Stock inválido",
                message: "El stock debe ser un número mayor o igual a 0"
            });
        }

        const result = pm.actualizarProducto(pid, prod);

        if (!result || typeof result === "string") {
            return response.status(409).json({
                error: "Error al actualizar producto",
                message: result || "No se pudo actualizar el producto"
            });
        }

        response.json({
            success: true,
            message: "Producto actualizado correctamente",
            data: result
        });
    } catch (error) {
        response.status(500).json({
            error: "Error interno del servidor",
            message: "No se pudo actualizar el producto",
            details: error.message
        });
    }
})



router.delete("/:pid", (request,response)=>{
    try {
        const pid = request.params.pid;

        // Validar que el ID sea un número válido
        if (!pid) {
            return response.status(400).json({
                error: "ID de producto inválido",
                message: "El ID del producto debe ser un número válido"
            });
        }

        // Validar que el producto exista antes de eliminar
        const existingProduct = pm.getProductsById(pid);
        if (!existingProduct) {
            return response.status(404).json({
                error: "Producto no encontrado",
                message: `No se encontró un producto con ID ${pid} para eliminar`
            });
        }

        const result = pm.eliminarElemento(pid);

        if (!result || typeof result === "string") {
            return response.status(409).json({
                error: "Error al eliminar producto",
                message: result || "No se pudo eliminar el producto"
            });
        }

        response.json({
            success: true,
            message: "Producto eliminado correctamente",
            deletedProduct: existingProduct
        });
    } catch (error) {
        response.status(500).json({
            error: "Error interno del servidor",
            message: "No se pudo eliminar el producto",
            details: error.message
        });
    }
})


module.exports=router