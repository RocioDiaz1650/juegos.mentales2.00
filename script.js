// Función para crear estrellas
function crearEstrellas(contenedorId) {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    for (let i = 0; i < 50; i++) {
        const estrella = document.createElement('div');
        estrella.classList.add('estrella');

        const tamaño = Math.random() * 3 + 1;
        estrella.style.width = `${tamaño}px`;
        estrella.style.height = `${tamaño}px`;

        estrella.style.left = `${Math.random() * 100}vw`;
        estrella.style.top = `${Math.random() * 100}vh`;

        estrella.style.animationDuration = `${Math.random() * 3 + 1}s`;
        estrella.style.animationDelay = `${Math.random() * 2}s`;

        contenedor.appendChild(estrella);
    }
}

// Cuando la página carga
window.onload = function () {
    crearEstrellas('estrellas');
    crearEstrellas('estrellas2');
    crearEstrellas('estrellas3');
};