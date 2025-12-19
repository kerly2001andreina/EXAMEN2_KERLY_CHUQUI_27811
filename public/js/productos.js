
const productos = [
    { nombre: "Cuaderno", precio: 2.00, categoria: "Útiles" },
    { nombre: "Lápiz", precio: 0.50, categoria: "Útiles" },
    { nombre: "Mochila", precio: 15.00, categoria: "Accesorios" },
    { nombre: "Mochila", precio: 15.00, categoria: "Accesorios" }
];

function mostrarProductos() {
    const cuerpoTabla = document.getElementById('tabla-body');
    cuerpoTabla.innerHTML = "";

    productos.forEach(producto => {
        const fila = `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio.toFixed(2)}</td>
                <td>${producto.categoria}</td>
            </tr>
        `;
        cuerpoTabla.innerHTML += fila;
    });
}

function calcularTotal() {
    let total = 0;

    productos.forEach(producto => {
        total += producto.precio;
    });

    const elementoResultado = document.getElementById('resultado-total');
    elementoResultado.innerText = `Total a pagar: $${total.toFixed(2)}`;
    
    elementoResultado.classList.remove('text-secondary');
    elementoResultado.classList.add('text-success', 'fw-bold');
}
document.addEventListener('DOMContentLoaded', () => {
    mostrarProductos();

    const btnCalcular = document.getElementById('btn-calcular');
    btnCalcular.addEventListener('click', calcularTotal);
});