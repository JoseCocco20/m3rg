/* Menu y banner de todas las paginas. Para cambiar el menu se edita MENU. */

const MENU = [
    { texto: "Inicio", url: "index.html" },
    { texto: "Miembros", sub: [
        { texto: "Investigadores", url: "investigadores.html" },
        { texto: "Estudiantes de Posgrado", url: "estudiantes_posgrado.html" },
        { texto: "Estudiantes de Maestría", url: "estudiantes_maestria.html" },
        { texto: "Estudiantes de Licenciatura", url: "estudiantes_licenciatura.html" }
    ]},
    { texto: "Publicaciones", sub: [
        { texto: "Artículos de Revista Indizada", url: "articulos.html" },
        { texto: "Capítulos de Libro", url: "capitulos.html" }
    ]},
    { texto: "Infraestructura", sub: [
        { texto: "Laboratorio de Síntesis de Nanomateriales", url: "lab_sintesis.html" },
        { texto: "Laboratorio de Ingeniería de Superficies", url: "lab_superficies.html" },
        { texto: "Laboratorio de Cómputo", url: "lab_computo.html" }
    ]},
    { texto: "Proyectos", sub: [
        { texto: "Proyectos CONAHCYT/SECIHTI", url: "proyecto_CONAHCYT.html" },
        { texto: "Proyectos UNAM (PAPIIT/PAPIME)", url: "proyecto_DGAP.html" }
    ]},
    { texto: "Egresados", sub: [
        { texto: "Posgrado", url: "posgrado.html" },
        { texto: "Licenciatura", url: "licenciatura.html" },
        { texto: "Tesis", url: "tesis.html" }
    ]},
    { texto: "Conexión UABC", url: "conexionuabc.html" },
    { texto: "Contacto", url: "contacto.html" }
];

/* pagina actual para marcar el menu */
const paginaActual = location.pathname.split("/").pop() || "index.html";

function crearOpcion(op, i) {
    if (!op.sub) {
        const activo = op.url === paginaActual ? " active" : "";
        return `<li class="nav-item"><a class="nav-link${activo}" href="${op.url}">${op.texto}</a></li>`;
    }
    const activo = op.sub.some(s => s.url === paginaActual) ? " active" : "";
    const opciones = op.sub.map(s =>
        `<li><a class="dropdown-item${s.url === paginaActual ? " active" : ""}" href="${s.url}">${s.texto}</a></li>`
    ).join("");
    return `
        <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle${activo}" href="#" id="menu${i}" role="button"
               data-bs-toggle="dropdown" aria-expanded="false">${op.texto}<span class="flecha" aria-hidden="true">▾</span></a>
            <ul class="dropdown-menu" aria-labelledby="menu${i}">${opciones}</ul>
        </li>`;
}

const encabezado = `
<header>
    <nav class="navbar navbar-expand-xl navbar-dark navbar-m3rg">
        <div class="container-fluid contenedor-nav">
            <a class="navbar-brand brand-container" href="index.html">
                <img src="img/m3rg.png" alt="Logo M3RG" class="logo">
                <span class="brand">CNyN-UNAM</span>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuPrincipal"
                    aria-controls="menuPrincipal" aria-expanded="false" aria-label="Abrir menú">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="menuPrincipal">
                <ul class="navbar-nav ms-auto">
                    ${MENU.map(crearOpcion).join("")}
                </ul>
            </div>
        </div>
    </nav>
</header>

<section class="banner">
    <div class="banner-overlay">
        <h1>M<sup>3</sup>RG</h1>
        <h2>Multifunctional Magnetic Materials Research Group</h2>
        <h3>THEORY-EXPERIMENTAL</h3>
    </div>
</section>`;

document.getElementById("encabezado").outerHTML = encabezado;
