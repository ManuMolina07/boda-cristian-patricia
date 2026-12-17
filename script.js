const sobre = document.getElementById("sobre");
const boton = document.getElementById("abrir");
const contenido = document.getElementById("contenido");

boton.addEventListener("click", function() {

    const musica = document.getElementById("musica");

    musica.loop = true;
    musica.currentTime = 0;
    musica.play();

    sobre.classList.add("abierto");

    boton.textContent = "INVITACIÓN ABIERTA";
    boton.disabled = true;

    setTimeout(function() {
        contenido.classList.add("mostrar");
        contenido.scrollIntoView({
            behavior: "smooth"
        });
    }, 1000);

});

/* CUENTA REGRESIVA */ 

function actualizarCuenta() {

    const fechaBoda = new Date("2026-12-26T11:30:00");
    const ahora = new Date();

    let diferencia = fechaBoda - ahora;

    if (diferencia < 0) {
        diferencia = 0;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    document.getElementById("dias").textContent = dias;
    document.getElementById("horas").textContent = horas;
    document.getElementById("minutos").textContent = minutos;
    document.getElementById("segundos").textContent = segundos;
}

actualizarCuenta();
setInterval(actualizarCuenta, 1000);

/* BOTON VOLVER */ 

const volverInicio = document.getElementById("volverInicio");

volverInicio.addEventListener("click", function() {

    const musica = document.getElementById("musica");
    musica.pause();
    musica.currentTime = 0;

    const sobre = document.getElementById("sobre");
    const botonAbrir = document.getElementById("abrir");
    const contenido = document.querySelector(".contenido");

    sobre.classList.remove("abierto");
    contenido.classList.remove("mostrar");

    botonAbrir.textContent = "Abrir invitación";
    botonAbrir.disabled = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* PAUSAR Y REANUDAR MUSICA AL SALIR Y VOLVER */

document.addEventListener("visibilitychange", function() {

    const musica = document.getElementById("musica");

    if (document.hidden) {
        musica.pause();
    } else {
        musica.play().catch(function() {
            console.log("No se pudo reanudar la música automáticamente.");
        });
    }

});
