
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



// document.getElementById('contactForm').addEventListener('submit', e => {
//     e.preventDefault();
//     const btn = e.target.querySelector('.btn-submit');
//     btn.textContent = 'Sent ✓';
//     btn.disabled = true;
// });

new TypeIt(".Welcometext", {
    lifeLike: false,
    speed: 0
}) 
.type("W")
	.pause(549)
	.type("E")
	.pause(508)
	.type("L")
	.pause(376)
	.type("C")
	.pause(311)
	.type("O")
	.pause(222)
	.type("M")
	.pause(344)
	.type("E")
	.pause(115)
	.type(" ")
	.pause(243)
	.type("T")
	.pause(375)
	.type("O")
	.pause(128)
	.type(" ")
	.pause(260)
	.type("M")
	.pause(218)
	.type("Y")
	.pause(220)
	.type(" ")
	.go();

    new TypeIt(".portfoliotext", { 
        lifeLike: false, 
        speed: 0 
    })
        .delete(9, {instant: true})
        .type(" ")
        .pause(627)
        .delete(1)
        .pause(300)
        .type("P")
        .pause(214)
        .type("O")
        .pause(434)
        .type("R")
        .pause(253)
        .type("T")
        .pause(760)
        .type("F")
        .pause(324)
        .type("O")
        .pause(207)
        .type("L")
        .pause(195)
        .type("I")
        .pause(153)
        .type("O")
        .go();