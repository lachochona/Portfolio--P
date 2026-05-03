
let carousel = document.querySelector('.carousel'),
    track = carousel.querySelector('.carousel--track'),
    row = carousel.querySelector('.carousel--row');

let clonedRow = row.cloneNode(true);

track.appendChild(clonedRow);

fetch('fotes.json')
    .then(res => res.json())
    .then(datos => {
        const galeria = document.querySelector('#ImagenCarusel');
        console.log(datos.Proyectos)
        if (galeria) {
            datos.Proyectos.forEach(proyecto => {
                galeria.innerHTML += `
                        <div class="ImagenCarusel">
                            <img src="${proyecto.imagen}" alt="${proyecto.titulo}">
                        </div>
                    `;
            });
        }
    });



    document.getElementById('contactForm').addEventListener('submit', e => {
        e.preventDefault();
        const btn = e.target.querySelector('.btn-submit');
        btn.textContent = 'Sent ✓';
        btn.disabled = true;
    });
    