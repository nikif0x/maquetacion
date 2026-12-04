// Filtros de la página Adoptar
// Lógica: dentro de cada grupo se elige una opción (o "Todos");
// entre grupos se combinan (la tarjeta debe cumplir TODOS los filtros activos).

(function () {
    const form = document.getElementById('filtros');
    const tarjetas = Array.from(document.querySelectorAll('.tarjeta-adopcion'));
    const contador = document.getElementById('contador');
    const sinResultados = document.getElementById('sinResultados');
    const grilla = document.getElementById('grilla');

    if (!form || !tarjetas.length) return;

    function aplicarFiltros() {
        // { especie: 'perro', edad: '', sexo: 'hembra', tamano: '' }
        const filtros = Object.fromEntries(new FormData(form));

        let visibles = 0;

        tarjetas.forEach(tarjeta => {
            const coincide = Object.entries(filtros).every(
                ([clave, valor]) => valor === '' || tarjeta.dataset[clave] === valor
            );

            tarjeta.hidden = !coincide;
            if (coincide) visibles++;
        });

        contador.textContent = visibles === 1
            ? 'Mostrando 1 animalito'
            : `Mostrando ${visibles} animalitos`;

        sinResultados.hidden = visibles !== 0;
        grilla.hidden = visibles === 0;
    }

    form.addEventListener('change', aplicarFiltros);

    // El evento "reset" se dispara ANTES de limpiar los campos,
    // por eso se espera un instante antes de volver a filtrar.
    form.addEventListener('reset', () => setTimeout(aplicarFiltros, 0));

    aplicarFiltros();
})();
