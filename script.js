const raiz = document.documentElement;

const boton = document.getElementById("botonTema");

const iconoTema = document.getElementById("iconoTema");


function aplicarTema(tema) {

    raiz.setAttribute("data-theme", tema);

    // Cambiar icono según el tema
    iconoTema.textContent = tema === "dark" ? "light_mode" : "dark_mode";

    // Guardar el tema para recuperarlo más adelante
    localStorage.setItem("tema", tema);

}

// Recuperar el tema que estaba antes
aplicarTema(localStorage.getItem("tema") || "light");


boton.addEventListener("click", function () {

    const actual = raiz.getAttribute("data-theme");

    aplicarTema(actual === "dark" ? "light" : "dark");

});

