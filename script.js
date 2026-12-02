
// Animación al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.querySelector(".contenedor");
    contenedor.classList.add("animar");

    // Efecto al pasar por la foto de perfil
    const foto = document.querySelector(".foto-perfil");

    foto.addEventListener("mouseenter", () => {
        foto.style.transform = "scale(1.05)";
    });

    foto.addEventListener("mouseleave", () => {
        foto.style.transform = "scale(1)";
    });

    // INTERACTIVIDAD DEL ACORDEÓN
    const botones = document.querySelectorAll(".acordeon-btn");

    botones.forEach(btn => {
        btn.addEventListener("click", () => {
            const contenido = btn.nextElementSibling;

            // Cerrar los demás acordeones
            document.querySelectorAll(".acordeon-contenido").forEach(c => {
                if (c !== contenido) {
                    c.classList.remove("activo");
                }
            });

            // Mostrar u ocultar el acordeón seleccionado
            contenido.classList.toggle("activo");
        });
    });
});

// PESTAÑAS DE LAS ETAPAS
function abrirEtapa(evento, nombreEtapa) {
    const contenidos = document.querySelectorAll(".tab-content");
    contenidos.forEach(contenido => contenido.classList.remove("active"));

    const botones = document.querySelectorAll(".tab-btn");
    botones.forEach(boton => boton.classList.remove("active"));

    document.getElementById(nombreEtapa).classList.add("active");
    evento.currentTarget.classList.add("active");
}

// CARRUSEL DE FOTOS
let fotoActual = 0;

let fotos = [
    "recursos/fotos/parada. jpeg.jpeg",
    "recursos/fotos/WhatsApp Image 2026-12-01 at 21.43.56.jpeg",
    "recursos/fotos/WhatsApp Image 2026-12-01 at 21.48.28.jpeg"
];

function cambiarFoto(direccion) {
    fotoActual = fotoActual + direccion;

    if (fotoActual >= fotos.length) {
        fotoActual = 0;
    }

    if (fotoActual < 0) {
        fotoActual = fotos.length - 1;
    }

    document.getElementById("fotoCarrusel").src = fotos[fotoActual];
}
