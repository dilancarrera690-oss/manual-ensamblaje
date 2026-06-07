// Seleccionamos todos los botones y secciones
const botones = document.querySelectorAll('.boton-paso');
const secciones = document.querySelectorAll('.seccion-paso');

// Función principal para cambiar de paso
function cambiarPaso(idPaso) {
    // 1. Quitar clase activa de todo
    botones.forEach(btn => btn.classList.remove('activo'));
    secciones.forEach(sec => sec.classList.remove('activa'));

    // 2. Activar el botón y sección seleccionada
    const botonActivo = document.querySelector(`[data-paso="${idPaso}"]`);
    const seccionActiva = document.getElementById(`paso${idPaso}`);

    botonActivo.classList.add('activo');
    seccionActiva.classList.add('activa');

    // 3. Desplazar suavemente hacia arriba en móviles
    if (window.innerWidth < 768) {
        seccionActiva.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Agregar evento de clic a cada botón
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const paso = boton.getAttribute('data-paso');
        cambiarPaso(paso);
    });
});

// Inicializar: mostrar el primer paso al cargar
document.addEventListener('DOMContentLoaded', () => {
    cambiarPaso(1);
});