const TIEMPO_AUTOPLAY = 5000; 

function mover(contenedor, direccion) {
    const carrusel = contenedor.querySelector('.carrusel');
    const total = carrusel.children.length;

    let indice = parseInt(carrusel.dataset.indice || '0', 10);
    indice = (indice + direccion + total) % total;

    carrusel.dataset.indice = indice;
    carrusel.style.transform = `translateX(-${indice * 100}%)`;
}


function moverCarrusel(boton, direccion) {
    const contenedor = boton.closest('.contenedor-carrusel');
    mover(contenedor, direccion);
    iniciarAutoplay(contenedor); 
}

// Avance automático
function iniciarAutoplay(contenedor) {
    clearInterval(contenedor.timer);
    contenedor.timer = setInterval(() => mover(contenedor, 1), TIEMPO_AUTOPLAY);
}

function detenerAutoplay(contenedor) {
    clearInterval(contenedor.timer);
}


document.querySelectorAll('.contenedor-carrusel').forEach(contenedor => {
    iniciarAutoplay(contenedor);

    
    contenedor.addEventListener('mouseenter', () => detenerAutoplay(contenedor));
    contenedor.addEventListener('mouseleave', () => iniciarAutoplay(contenedor));
});

// ANIMACION APARICIÓN
const revealEls = document.querySelectorAll(
    '.reveal-fade-up, .reveal-slide-left, .reveal-slide-right'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));
// FIN DE ANIMACION APARICIÓN

