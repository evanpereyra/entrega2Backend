const socket = io();

// Escuchar actualización de productos
socket.on('products', (products) => {
    const productsList = document.getElementById('productsList');
    
    if (products.length === 0) {
        productsList.innerHTML = '<div><p>No hay productos disponibles</p></div>';
        return;
    }
    
    productsList.innerHTML = products.map(product => `
        <div id="product-${product.id}">
            <div>
                ${product.thumbnail ? `<img src="${product.thumbnail}" alt="${product.title}">` : ''}
                <div>
                    <h6>${product.title}</h6>
                    <p>${product.description}</p>
                    <p><strong>Precio:</strong> $${product.price}</p>
                    <p><strong>Código:</strong> ${product.code}</p>
                    <p><strong>Stock:</strong> ${product.stock}</p>
                    <p><strong>Categoría:</strong> ${product.category}</p>
                    <button onclick="deleteProduct('${product.id}')">Eliminar</button>
                </div>
            </div>
        </div>
    `).join('');
});

// Escuchar respuesta de agregar producto
socket.on('productAdded', (data) => {
    if (data.success) {
        alert(data.message);
        document.getElementById('productForm').reset();
    } else {
        alert('Error: ' + data.message);
    }
});

// Escuchar respuesta de eliminar producto
socket.on('productDeleted', (data) => {
    if (data.success) {
        alert(data.message);
    } else {
        alert('Error: ' + data.message);
    }
});

// Manejar envío del formulario
document.getElementById('productForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const productData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        price: parseFloat(document.getElementById('price').value),
        code: document.getElementById('code').value,
        stock: parseInt(document.getElementById('stock').value),
        category: document.querySelector('select').value,
        thumbnail: document.getElementById('thumbnail').value || '',
        status: document.getElementById('status').checked
    };
    
    socket.emit('newProduct', productData);
});

// Función para eliminar producto
function deleteProduct(productId) {
    if (confirm('¿Está seguro que desea eliminar este producto?')) {
        socket.emit('deleteProduct', productId);
    }
}
