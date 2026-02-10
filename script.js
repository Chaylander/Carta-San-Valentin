// BOTÓN SÍ (transición)
const btnSi = document.getElementById("bontonsi");

btnSi.addEventListener("click", function (e) {
    e.preventDefault(); // evita que navegue de golpe
    document.body.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "final.html";
    }, 800);
});


// BOTÓN NO (huye 😈)
const btnNo = document.getElementById("btnNo");

btnNo.addEventListener("mouseenter", moverBoton);
btnNo.addEventListener("click", moverBoton);

function moverBoton() {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 200 - 100;

    btnNo.style.transform = `translate(${x}px, ${y}px)`;
}