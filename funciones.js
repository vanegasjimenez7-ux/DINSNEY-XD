
/* FUNCIONES JavaScript del sitio Disney XD  


/* Esperamos a que cargue todo el HTML antes de ejecutar */
document.addEventListener("DOMContentLoaded", function () {

    /* 1) MENÚ HAMBURGUESA */
    /* Muestra u oculta el menú de navegación en el celular */
    const botonMenu = document.getElementById("menu-btn");
    const menu = document.getElementById("menu");

    if (botonMenu && menu) {
        botonMenu.addEventListener("click", function () {
            menu.classList.toggle("abierto");
        });
    }

    /* 2) RESALTAR LA PÁGINA ACTUAL */
    /* Le pone la clase "activo" al enlace de la página      */
    /* que el usuario está viendo en ese momento.            */
    const paginaActual = location.pathname.split("/").pop() || "index.html";
    const enlaces = document.querySelectorAll("nav a");

    enlaces.forEach(function (enlace) {
        if (enlace.getAttribute("href") === paginaActual) {
            enlace.classList.add("activo");
        }
    });

    /* 3) ANIMACIÓN AL HACER SCROLL */
    /* Los elementos con la clase "aparece" se muestran      */
    /* cuando entran en la pantalla.                         */
    const elementos = document.querySelectorAll(".aparece");

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
            }
        });
    }, { threshold: 0.15 });

    elementos.forEach(function (el) {
        observador.observe(el);
    });

    /* 4) TARJETAS DE SERIES */
    /* Al hacer clic en una serie se despliega su detalle.   */
    const series = document.querySelectorAll(".serie");

    series.forEach(function (serie) {
        serie.addEventListener("click", function () {
            serie.classList.toggle("abierta");
        });
    });

    /* 5) BOTÓN "VOLVER ARRIBA"  */
    const botonArriba = document.getElementById("arriba");

    if (botonArriba) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 300) {
                botonArriba.style.display = "block";
            } else {
                botonArriba.style.display = "none";
            }
        });

        botonArriba.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* 6) AÑO ACTUAL EN EL PIE DE PÁGINA */
    const reloj = document.getElementById("anio");
    if (reloj) {
        reloj.textContent = new Date().getFullYear();
    }

});
