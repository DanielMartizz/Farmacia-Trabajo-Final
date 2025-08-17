// Esperamos que todo el contenido del DOM esté cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function () {

    /* =========================================================
       1. SWIPER PRINCIPAL (CARRUSEL DE IMÁGENES DEL HEADER)
       =========================================================
       - Este carrusel (mySwiper-1) muestra imágenes grandes con texto,
         normalmente usado en la parte superior (banner principal).
       - Configurado para:
           * Bucle infinito (loop)
           * Botones de navegación (siguiente / anterior)
           * Paginación (puntitos que puedes pulsar)
           * Autoplay (cambia automáticamente cada 4 segundos)
    ========================================================= */
    const swiper1 = new Swiper('.mySwiper-1', {
        loop: true, // Las diapositivas se repiten infinitamente
        navigation: {
            nextEl: '.swiper-button-next', // Botón siguiente
            prevEl: '.swiper-button-prev', // Botón anterior
        },
        pagination: {
            el: '.swiper-pagination', // Contenedor de paginación
            clickable: true, // Permite hacer clic en los puntitos
        },
        autoplay: {
            delay: 4000, // Tiempo en milisegundos entre cada cambio
            disableOnInteraction: false, // El autoplay sigue incluso si el usuario interactúa
        },
    });

    /* =========================================================
       2. SWIPER SECUNDARIO (CARRUSEL OPCIONAL DE PRODUCTOS)
       =========================================================
       - Este es opcional y se puede usar para mostrar productos
         en forma de carrusel horizontal.
       - Configurado con:
           * 3 elementos visibles por vista en pantallas grandes
           * Ajuste automático para pantallas pequeñas
           * Espaciado entre elementos
    ========================================================= */
    const swiper2 = new Swiper('.mySwiper-2', {
        slidesPerView: 3,  // Número de productos visibles
        spaceBetween: 30,  // Espacio en píxeles entre cada producto
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            768: { slidesPerView: 2 }, // Tablets: 2 por vista
            480: { slidesPerView: 1 }, // Móviles: 1 por vista
        },
    });

    /* =========================================================
       3. SISTEMA DE CARRITO DE COMPRAS
       =========================================================
       - Guardamos los productos seleccionados en un array "carrito"
       - Mostramos el número de productos en un contador
       - Al hacer clic en el carrito, se genera un mensaje de WhatsApp
         con el detalle de la compra
    ========================================================= */

    // Array que almacenará los productos añadidos
    let carrito = [];

    /**
     * Función para agregar un producto al carrito
     * @param {string} nombre - Nombre del producto
     * @param {number} precio - Precio del producto
     */
    function agregarAlCarrito(nombre, precio) {
        carrito.push({ nombre, precio }); // Añade el producto como objeto
        actualizarCarrito(); // Actualiza contador visual
    }

    /**
     * Función para actualizar el contador del carrito
     */
    function actualizarCarrito() {
        document.getElementById("cart-count").textContent = carrito.length;
    }

    /**
     * Evento: al hacer clic en el icono del carrito
     * - Si el carrito está vacío, muestra una alerta
     * - Si hay productos, genera un mensaje de WhatsApp con el pedido
     */
    document.getElementById("cart-container").addEventListener("click", function () {
        if (carrito.length === 0) {
            alert("Tu carrito está vacío.");
            return;
        }

        // Mensaje de WhatsApp
        let mensaje = "Hola, quiero comprar:\n";
        let total = 0;

        carrito.forEach((p, i) => {
            mensaje += `${i + 1}. ${p.nombre} - $${p.precio.toLocaleString('es-CO')}\n`;
            total += p.precio;
        });

        mensaje += `\nTotal: $${total.toLocaleString('es-CO')}`;

        // Abrir WhatsApp con el mensaje precargado
        window.open(`https://wa.me/573001112233?text=${encodeURIComponent(mensaje)}`, "_blank");
    });

    /* =========================================================
       4. ASIGNACIÓN DE EVENTOS A BOTONES "COMPRAR"
       =========================================================
       - Selecciona todos los botones de productos
       - Extrae nombre y precio de cada producto
       - Llama a la función agregarAlCarrito
    ========================================================= */
    document.querySelectorAll(".product .boton1").forEach(boton => {
        boton.addEventListener("click", function (e) {
            e.preventDefault();

            // Obtiene el nombre del producto desde el <h4>
            const nombre = this.parentElement.querySelector("h4").textContent;

            // Obtiene el precio desde el atributo personalizado data-price del contenedor .product
            const precio = parseInt(this.parentElement.dataset.price);

            // Añade el producto al carrito
            agregarAlCarrito(nombre, precio);
        });
    });

    // Aseguramos que el carrito esté visible al cargar la página
    document.getElementById("cart-container").style.display = "block";
});
// Fin del script