/* =========================================
   🍃 HOJAS DE KONOHA
========================================= */

const contenedorHojas =
    document.getElementById("hojas-konoha");


function crearHoja() {

    if (!contenedorHojas) return;


    const hoja = document.createElement("div");

    hoja.classList.add("hoja");

    // Símbolo de hoja
    hoja.innerHTML = "🍃";


    // Posición aleatoria
    hoja.style.left =
        Math.random() * 100 + "vw";


    // Tamaño aleatorio
    const tamaño =
        Math.random() * 15 + 15;

    hoja.style.fontSize =
        tamaño + "px";


    // Duración aleatoria
    const duracion =
        Math.random() * 8 + 7;

    hoja.style.animationDuration =
        duracion + "s";


    // Retraso aleatorio
    hoja.style.animationDelay =
        Math.random() * 5 + "s";


    // Movimiento horizontal
    hoja.style.transform =
        `rotate(${Math.random() * 360}deg)`;


    contenedorHojas.appendChild(hoja);


    // Eliminar cuando termine
    setTimeout(() => {

        hoja.remove();

    }, (duracion + 6) * 1000);

}


/* Crear hojas continuamente */

setInterval(crearHoja, 700);


/* Crear algunas inmediatamente */

for (let i = 0; i < 10; i++) {

    setTimeout(
        crearHoja,
        i * 400
    );

}


/* =========================================
   🔥 PARTÍCULAS DE CHAKRA
========================================= */

const elementosChakra =
    document.querySelectorAll(".chakra-hover");


elementosChakra.forEach(elemento => {

    elemento.addEventListener(
        "mousemove",
        crearChakra
    );

});


function crearChakra(e) {

    const particula =
        document.createElement("span");


    particula.classList.add(
        "chakra-particle"
    );


    particula.style.left =
        e.clientX + "px";


    particula.style.top =
        e.clientY + "px";


    // Dirección aleatoria
    const x =
        (Math.random() - 0.5) * 80;


    const y =
        (Math.random() - 0.5) * 80;


    particula.style.setProperty(
        "--x",
        x + "px"
    );


    particula.style.setProperty(
        "--y",
        y + "px"
    );


    document.body.appendChild(
        particula
    );


    setTimeout(() => {

        particula.remove();

    }, 800);

}


/* =========================================
   💌 SORPRESA DE LA CARTA
========================================= */

function mostrarSorpresa() {

    const sorpresa =
        document.getElementById("sorpresa");


    if (sorpresa.style.display === "block") {

        sorpresa.style.display = "none";

    } else {

        sorpresa.style.display = "block";

        crearExplosionChakra();

    }

}


/* =========================================
   🔥 EXPLOSIÓN DE CHAKRA
========================================= */

function crearExplosionChakra() {

    for (let i = 0; i < 30; i++) {

        const particula =
            document.createElement("span");


        particula.classList.add(
            "chakra-particle"
        );


        const centroX =
            window.innerWidth / 2;


        const centroY =
            window.innerHeight / 2;


        particula.style.left =
            centroX + "px";


        particula.style.top =
            centroY + "px";


        const angulo =
            Math.random() * Math.PI * 2;


        const distancia =
            Math.random() * 200 + 50;


        const x =
            Math.cos(angulo) * distancia;


        const y =
            Math.sin(angulo) * distancia;


        particula.style.setProperty(
            "--x",
            x + "px"
        );


        particula.style.setProperty(
            "--y",
            y + "px"
        );


        document.body.appendChild(
            particula
        );


        setTimeout(() => {

            particula.remove();

        }, 800);

    }

}
/* =========================================
   🖼️ ABRIR FOTO
========================================= */

function abrirFoto(src) {

    const visor =
        document.getElementById("visorFoto");

    const fotoGrande =
        document.getElementById("fotoGrande");


    fotoGrande.src = src;

    visor.classList.add("activo");

}


/* =========================================
   ❌ CERRAR FOTO
========================================= */

function cerrarFoto(event) {

    // Evita que el clic en la X
    // se propague al fondo

    if (event) {

        event.stopPropagation();

    }


    const visor =
        document.getElementById("visorFoto");


    visor.classList.remove("activo");

}


/* =========================================
   ESC PARA CERRAR
========================================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        cerrarFoto();

    }

});