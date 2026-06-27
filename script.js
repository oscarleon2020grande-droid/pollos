// ==================== DATOS DE PRODUCTOS ====================
let productos = JSON.parse(localStorage.getItem("productos")) || [];

// ==================== DATOS DE GALERÍA ====================
const galeriaImagenes = [
    'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1555939594-58d7cb561404?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1555939594-58d7cb561404?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=600&h=400&fit=crop'
];

// ==================== DATOS DE TESTIMONIOS ====================
const testimonios = [
    {
        nombre: 'Juan García',
        calificacion: 5,
        comentario: 'El mejor pollo asado que he probado. Muy jugoso y sabroso. ¡Recomendado!',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
        nombre: 'María López',
        calificacion: 5,
        comentario: 'Excelente servicio y comida deliciosa. Siempre vuelvo por más.',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    {
        nombre: 'Carlos Rodríguez',
        calificacion: 4,
        comentario: 'Muy buena calidad. El combo familiar es perfecto para la familia.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    {
        nombre: 'Ana Martínez',
        calificacion: 5,
        comentario: 'Rápido, delicioso y a buen precio. Mi lugar favorito para comer pollo.',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    }
];

// ==================== CARRITO ====================
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function actualizarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
    renderizarCarrito();
    actualizarTotalPago();
}

function actualizarContadorCarrito() {
    const contador = carrito.reduce((total, item) => total + item.cantidad, 0);
    document.getElementById('carrito-contador').textContent = contador;
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const itemCarrito = carrito.find(item => item.id === id);

    if (itemCarrito) {
        itemCarrito.cantidad++;
    } else {
        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    actualizarCarrito();
    mostrarNotificacion('Producto agregado al carrito');
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    actualizarCarrito();
}

function cambiarCantidad(id, cantidad) {
    const item = carrito.find(item => item.id === id);
    if (item) {
        item.cantidad = Math.max(1, cantidad);
        actualizarCarrito();
    }
}

function renderizarCarrito() {
    const carritoItems = document.getElementById('carrito-items');
    const carritoTotal = document.getElementById('carrito-total');

    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #999;">Tu carrito está vacío</p>';
        carritoTotal.textContent = 'S/. 0.00';
        return;
    }

    let html = '';
    let total = 0;

    carrito.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        html += `
            <div class="carrito-item">
                <img src="${item.imagen}" alt="${item.nombre}" class="carrito-item-imagen">
                <div class="carrito-item-info">
                    <div class="carrito-item-nombre">${item.nombre}</div>
                    <div class="carrito-item-precio">S/. ${item.precio.toFixed(2)}</div>
                    <div class="carrito-item-cantidad">
                        <button onclick="cambiarCantidad(${item.id}, ${item.cantidad - 1})">-</button>
                        <span>${item.cantidad}</span>
                        <button onclick="cambiarCantidad(${item.id}, ${item.cantidad + 1})">+</button>
                    </div>
                </div>
                <button class="btn-eliminar" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
            </div>
        `;
    });

    carritoItems.innerHTML = html;
    carritoTotal.textContent = `S/. ${total.toFixed(2)}`;
}

// ==================== PRODUCTOS ====================
function renderizarProductos(filtro = 'todos') {
    const productosGrid = document.getElementById('productos-grid');
    const productosFiltrados = filtro === 'todos' 
        ? productos 
        : productos.filter(p => p.categoria === filtro);

    let html = '';

    productosFiltrados.forEach(producto => {
        html += `
            <div class="producto-card">
                <img src="${producto.imagen}" alt="${producto.nombre}" class="producto-imagen">
                <div class="producto-info">
                    <span class="producto-categoria">${producto.categoria}</span>
                    <h3 class="producto-nombre">${producto.nombre}</h3>
                    <p class="producto-descripcion">${producto.descripcion}</p>
                    <div class="producto-footer">
                        <span class="producto-precio">S/. ${producto.precio.toFixed(2)}</span>
                        <button class="btn-agregar" onclick="agregarAlCarrito(${producto.id})">
                            <i class="fas fa-shopping-cart"></i> Agregar
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    productosGrid.innerHTML = html;
}

// ==================== PROMOCIONES ====================
function renderizarPromociones() {
    const promocionesGrid = document.getElementById('promociones-grid');
    const promociones = productos.filter(p => p.promocion);

    let html = '';

    promociones.forEach(promo => {
        html += `
            <div class="promocion-card">
                <div class="promocion-badge">-${promo.descuento}%</div>
                <h3 class="promocion-titulo">${promo.nombre}</h3>
                <p class="promocion-descripcion">${promo.descripcion}</p>
                <div class="promocion-precio">
                    <span class="promocion-precio-original">S/. ${promo.precioOriginal.toFixed(2)}</span>
                    S/. ${promo.precio.toFixed(2)}
                </div>
                <button class="btn btn-primary" onclick="agregarAlCarrito(${promo.id})">
                    Agregar al Carrito
                </button>
            </div>
        `;
    });

    promocionesGrid.innerHTML = html;
}

// ==================== GALERÍA ====================
let indiceGaleria = 0;

function renderizarGaleria() {
    const galeriaGrid = document.getElementById('galeria-grid');

    let html = '';

    galeriaImagenes.forEach((imagen, index) => {
        html += `
            <div class="galeria-item" onclick="abrirGaleria(${index})">
                <img src="${imagen}" alt="Galería ${index + 1}">
                <div class="galeria-overlay">
                    <i class="fas fa-search-plus"></i>
                </div>
            </div>
        `;
    });

    galeriaGrid.innerHTML = html;
}

function abrirGaleria(index) {
    indiceGaleria = index;
    const modal = document.getElementById('modal-galeria');
    modal.classList.add('active');
    actualizarImagenGaleria();
}

function cerrarGaleria() {
    document.getElementById('modal-galeria').classList.remove('active');
}

function actualizarImagenGaleria() {
    document.getElementById('modal-imagen').src = galeriaImagenes[indiceGaleria];
}

function siguienteImagen() {
    indiceGaleria = (indiceGaleria + 1) % galeriaImagenes.length;
    actualizarImagenGaleria();
}

function imagenAnterior() {
    indiceGaleria = (indiceGaleria - 1 + galeriaImagenes.length) % galeriaImagenes.length;
    actualizarImagenGaleria();
}

// ==================== TESTIMONIOS ====================
function renderizarTestimonios() {
    const testimoniosGrid = document.getElementById('testimonios-grid');

    let html = '';

    testimonios.forEach(testimonio => {
        let estrellas = '';
        for (let i = 0; i < testimonio.calificacion; i++) {
            estrellas += '<i class="fas fa-star"></i>';
        }

        html += `
            <div class="testimonio-card">
                <img src="${testimonio.avatar}" alt="${testimonio.nombre}" class="testimonio-avatar">
                <h3 class="testimonio-nombre">${testimonio.nombre}</h3>
                <div class="testimonio-estrellas">${estrellas}</div>
                <p class="testimonio-texto">"${testimonio.comentario}"</p>
            </div>
        `;
    });

    testimoniosGrid.innerHTML = html;
}

// ==================== FORMULARIO ====================
function validarFormulario() {
    const nombre = document.getElementById('nombre').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const email = document.getElementById('email').value.trim();
    const direccion = document.getElementById('direccion').value.trim();
    const tipoPedido = document.getElementById('tipo-pedido').value;
    const horario = document.getElementById('horario').value;

    let valido = true;

    // Limpiar errores
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    // Validar nombre
    if (!nombre) {
        document.getElementById('error-nombre').textContent = 'El nombre es requerido';
        valido = false;
    }

    // Validar teléfono
    if (!telefono || !/^\d{9,}$/.test(telefono.replace(/\D/g, ''))) {
        document.getElementById('error-telefono').textContent = 'Ingresa un teléfono válido';
        valido = false;
    }

    // Validar email
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('error-email').textContent = 'Ingresa un email válido';
        valido = false;
    }

    // Validar dirección
    if (!direccion) {
        document.getElementById('error-direccion').textContent = 'La dirección es requerida';
        valido = false;
    }

    // Validar tipo de pedido
    if (!tipoPedido) {
        document.getElementById('error-tipo-pedido').textContent = 'Selecciona un tipo de pedido';
        valido = false;
    }

    // Validar horario
    if (!horario) {
        document.getElementById('error-horario').textContent = 'Selecciona un horario';
        valido = false;
    }

    const metodoPago = document.getElementById('metodo-pago').value;

if (metodoPago === 'tarjeta') {
    const tarjeta = document.getElementById('tarjeta').value.trim();
    const mes = document.getElementById('mes-exp').value;
const anio = document.getElementById('anio-exp').value;
    const cvv = document.getElementById('cvv').value.trim();

    if (!tarjeta || tarjeta.length < 12) {
        alert('Ingresa un número de tarjeta válido');
        valido = false;
    }

 if (!mes || !anio) {
    alert('Ingresa la fecha de expiración completa');
    valido = false;
}
    if (!cvv || cvv.length < 3) {
        alert('Ingresa un CVV válido');
        valido = false;
    }
}
    return valido;
}

function enviarPedido(e) {
    e.preventDefault();

    if (!validarFormulario()) return;

    if (carrito.length === 0) {
        mostrarNotificacion('Agrega productos al carrito primero');
        return;
    }

    const metodoPago = document.getElementById('metodo-pago').value;
    const total = document.getElementById('total-pago').textContent;

    const pedido = {
        nombre: document.getElementById('nombre').value,
        telefono: document.getElementById('telefono').value,
        email: document.getElementById('email').value,
        direccion: document.getElementById('direccion').value,
        tipoPedido: document.getElementById('tipo-pedido').value,
        horario: document.getElementById('horario').value,
        notas: document.getElementById('notas').value,
        metodoPago,
        total,
        carrito,
        fecha: new Date().toLocaleString()
    };

    let pedidos = JSON.parse(localStorage.getItem('pedidos')) || [];
    pedidos.push(pedido);
    localStorage.setItem('pedidos', JSON.stringify(pedidos));

    mostrarNotificacion(`Pedido realizado. Total: S/. ${total}`);

    document.getElementById('formulario-pedidos').reset();
    carrito = [];
    actualizarCarrito();
    actualizarTotalPago();
}
// ==================== NOTIFICACIONES ====================
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);

    setTimeout(() => {
        notificacion.remove();
    }, 3000);
}

// ==================== MENÚ HAMBURGUESA ====================
document.getElementById('hamburger').addEventListener('click', function() {
    const nav = document.getElementById('nav');
    nav.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('nav').classList.remove('active');
    });
});

// ==================== CARRITO MODAL ====================
document.getElementById('btn-carrito').addEventListener('click', function() {
    document.getElementById('modal-carrito').classList.add('active');
});

document.getElementById('carrito-close').addEventListener('click', function() {
    document.getElementById('modal-carrito').classList.remove('active');
});

document.getElementById('modal-carrito').addEventListener('click', function(e) {
    if (e.target === this) {
        this.classList.remove('active');
    }
});
function actualizarTotalPago() {
    let total = carrito.reduce((sum, item) => {
        return sum + (item.precio * item.cantidad);
    }, 0);

    document.getElementById('total-pago').textContent = total.toFixed(2);
}
// ==================== GALERÍA MODAL ====================
document.getElementById('modal-close').addEventListener('click', cerrarGaleria);
document.getElementById('modal-prev').addEventListener('click', imagenAnterior);
document.getElementById('modal-next').addEventListener('click', siguienteImagen);

document.getElementById('modal-galeria').addEventListener('click', function(e) {
    if (e.target === this) {
        cerrarGaleria();
    }
});

// Navegación con teclado en galería
document.addEventListener('keydown', function(e) {
    if (document.getElementById('modal-galeria').classList.contains('active')) {
        if (e.key === 'ArrowLeft') imagenAnterior();
        if (e.key === 'ArrowRight') siguienteImagen();
        if (e.key === 'Escape') cerrarGaleria();
    }
});

// ==================== FILTROS ====================
document.querySelectorAll('.filtro-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filtro = this.getAttribute('data-filtro');
        renderizarProductos(filtro);
    });
});

// ==================== BOTONES FLOTANTES ====================
document.getElementById('btn-redes').addEventListener('click', function() {
    document.getElementById('redes-menu').classList.toggle('active');
});

// Cerrar menú de redes al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('.btn-flotante.redes')) {
        document.getElementById('redes-menu').classList.remove('active');
    }
});

// ==================== BOTONES DE ACCIÓN ====================
document.getElementById('btn-ordenar-hero').addEventListener('click', function() {
    document.getElementById('modal-carrito').classList.add('active');
});

document.getElementById('btn-menu-hero').addEventListener('click', function() {
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
});

document.querySelector('.btn-ordenar').addEventListener('click', function() {
    document.getElementById('modal-carrito').classList.add('active');
});
document.getElementById('btn-checkout').addEventListener('click', function() {

    if(carrito.length === 0){
        mostrarNotificacion('Tu carrito está vacío');
        return;
    }

    document.getElementById('pedidos').scrollIntoView({
        behavior: 'smooth'
    });

    document.getElementById('modal-carrito').classList.remove('active');

    mostrarNotificacion('Completa tus datos para finalizar el pedido');
});
// ==================== FORMULARIO ====================
document.getElementById('formulario-pedidos').addEventListener('submit', enviarPedido);

// ==================== INICIALIZACIÓN ====================
document.addEventListener('DOMContentLoaded', function() {
    renderizarProductos();
    renderizarPromociones();
    renderizarGaleria();
    renderizarTestimonios();
    actualizarContadorCarrito();
    renderizarCarrito();
});

// ==================== SCROLL SUAVE ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


document.getElementById('metodo-pago').addEventListener('change', function () {
    const metodo = this.value;
    const tarjeta = document.getElementById('pago-tarjeta');

    if (metodo === 'tarjeta') {
        tarjeta.style.display = 'block';
    } else {
        tarjeta.style.display = 'none';
    }
});

function actualizarTotalPago() {
    let total = carrito.reduce((sum, item) => {
        return sum + (item.precio * item.cantidad);
    }, 0);

    const elemento = document.getElementById('total-pago');

    if (elemento) {
        elemento.textContent = total.toFixed(2);
    }
}
let productosCache = JSON.stringify(productos);

setInterval(() => {
    const nuevos = localStorage.getItem("productos") || "[]";

    if (nuevos !== productosCache) {
        productosCache = nuevos;
        productos = JSON.parse(nuevos);

        renderizarProductos();
        renderizarPromociones();
    }
}, 2000);






