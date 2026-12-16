let titulo = document.querySelector("h1");
let parrafo = document.querySelector("#parrafo");
console.log(titulo);
console.log(parrafo);
console.log(titulo.textContent);
function saludarUNC() {
    alert("Bienvenido a la Universidad Nacional de Cajamarca");
}

let btnsaludarcax = document.getElementById("saludar-cajamarca");
btnsaludarcax.addEventListener("click", saludarCajamarca);

function saludarCajamarca() {
    alert("Hola, Cajamarca que tal");
}

let btnsaludarPeru = document.getElementById("saludar-peru");
btnsaludarPeru.onclick = saludarPeru;

function saludarPeru() {
    alert("Hola, Perú que tal");
}

btnsaludarPeru.onclick = function () {
    alert("Hola, Perú que tal como estan");
}