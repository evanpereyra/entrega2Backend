const express=require('express');
const {engine}=require("express-handlebars")
const productRouter=require("./router/productRouter")
const cartRouter=require("./router/cartRouter")
const ProductManager=require("./dao/ProductManager")
const {createServer}=require("http")
const {Server}=require("socket.io")

const PORT=8080;

const app=express();
const httpServer=createServer(app)
const io=new Server(httpServer)

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.engine("hbs", engine({extname:"hbs", }))
app.set("view engine", "hbs")
app.set("views", "./src/views")

app.use(express.static('public'))

const pm = new ProductManager();

app.use('/api/products', productRouter)
app.use('/api/carts', cartRouter)

app.get('/', (req, res) => {
    const products = pm.getProducts();
    res.render('home', { products: products || [], nombre: 'Usuario' });
});

app.get('/realtimeproducts', (req, res)=>{
    const products = pm.getProducts();
    res.render('realTimeProducts', { products: products || [] });
})

// WebSocket connection
io.on('connection', (socket) => {
    console.log('Cliente conectado');
    
    // Emitir lista inicial de productos
    socket.emit('products', pm.getProducts());
    
    // Escuchar evento de creación de producto
    socket.on('newProduct', (productData) => {
        try {
            const result = pm.addProducto(productData);
            if (result && typeof result !== "string") {
                // Emitir a todos los clientes la nueva lista de productos
                io.emit('products', pm.getProducts());
                socket.emit('productAdded', { success: true, message: 'Producto agregado exitosamente' });
            } else {
                socket.emit('productAdded', { success: false, message: result || 'Error al agregar producto' });
            }
        } catch (error) {
            socket.emit('productAdded', { success: false, message: error.message });
        }
    });
    
    // Escuchar evento de eliminación de producto
    socket.on('deleteProduct', (productId) => {
        try {
            const result = pm.eliminarElemento(productId);
            if (result && typeof result !== "string") {
                io.emit('products', pm.getProducts());
                socket.emit('productDeleted', { success: true, message: 'Producto eliminado exitosamente' });
            } else {
                socket.emit('productDeleted', { success: false, message: result || 'Error al eliminar producto' });
            }
        } catch (error) {
            socket.emit('productDeleted', { success: false, message: error.message });
        }
    });
    
    socket.on('disconnect', () => {
        console.log('Cliente desconectado');
    });
});

httpServer.listen(PORT,()=>{
    console.log(`Server escuchando en puerto ${PORT}`);
});

module.exports={server: httpServer, io}