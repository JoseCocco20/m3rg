/* Lista de miembros y modal con su informacion (datos en miembros.js). */

function escapar(texto) {
    const div = document.createElement("div");
    div.textContent = texto || "";
    return div.innerHTML;
}

function rutaFoto(m) {
    return m.foto ? "img/miembros/" + m.foto : "img/miembros/sin-foto.svg";
}

const NOMBRE_SECCION = {
    investigadores: "Investigadores",
    posdoctorantes: "Estudiantes de Posgrado",
    maestria: "Estudiantes de Maestría",
    licenciatura: "Estudiantes de Licenciatura"
};

const contenedorLista = document.getElementById("lista-miembros");

if (contenedorLista) {
    const categoria = contenedorLista.dataset.categoria;
    const lista = MIEMBROS.filter(m => m.categoria === categoria);

    /* lista */
    if (lista.length === 0) {
        contenedorLista.innerHTML =
            `<p class="aviso-vacio">Próximamente se agregará la información de esta sección.</p>`;
    } else {
        /* fila con modal o solo nombre */
        const fila = m => m.soloNombre ? `
                <li>
                    <div class="miembro-fila miembro-simple">
                        <span class="miembro-nombre">${escapar(m.nombre)}</span>
                        ${m.programa ? `<span class="miembro-cargo">${escapar(m.programa)}</span>` : ""}
                    </div>
                </li>` : `
                <li>
                    <button type="button" class="miembro-fila" data-id="${escapar(m.id)}"
                            data-bs-toggle="modal" data-bs-target="#modalMiembro">
                        <img src="${rutaFoto(m)}" alt="" class="miembro-mini">
                        <span class="miembro-texto">
                            <span class="miembro-nombre">${escapar(m.nombre)}</span>
                            <span class="miembro-cargo">${escapar(m.cargo)}</span>
                        </span>
                        <span class="miembro-ver">Ver perfil y CV ›</span>
                    </button>
                </li>`;

        /* agrupar por nivel si existe */
        const niveles = [...new Set(lista.map(m => m.nivel || ""))];
        const bloques = niveles.map(n => {
            const grupo = lista.filter(m => (m.nivel || "") === n);
            return `
            ${n ? `<div class="nodo-titulo">${escapar(n)}</div>` : ""}
            <ul class="lista-miembros">${grupo.map(fila).join("")}
            </ul>`;
        }).join("");

        contenedorLista.innerHTML = `
            <p class="subtitulo-seccion">${lista.length} ${lista.length === 1 ? "miembro" : "miembros"}</p>
            ${bloques}`;
    }

    /* modal */
    document.body.insertAdjacentHTML("beforeend", `
        <div class="modal fade modal-miembro" id="modalMiembro" tabindex="-1" aria-labelledby="modalMiembroTitulo" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 class="modal-title" id="modalMiembroTitulo">Perfil</h2>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                    </div>
                    <div class="modal-body" id="modalMiembroCuerpo"></div>
                </div>
            </div>
        </div>`);

    const modal = document.getElementById("modalMiembro");
    const titulo = document.getElementById("modalMiembroTitulo");
    const cuerpo = document.getElementById("modalMiembroCuerpo");

    function llenarModal(m) {
        const cv = m.cv ? "cv/" + m.cv : "";
        titulo.textContent = NOMBRE_SECCION[m.categoria] || "Perfil";

        cuerpo.innerHTML = `
            <div class="perfil">
                <img src="${rutaFoto(m)}" alt="Foto de ${escapar(m.nombre)}" class="perfil-foto">
                <div class="perfil-datos">
                    <h3 class="perfil-nombre">${escapar(m.nombre)}</h3>
                    <p class="perfil-cargo">${escapar(m.cargo)}</p>
                    <dl class="perfil-lista">
                        <dt>Correo</dt>
                        <dd><a href="mailto:${escapar(m.correo)}">${escapar(m.correo)}</a></dd>
                        ${m.orcid ? `
                        <dt>ORCID</dt>
                        <dd><a href="https://orcid.org/${escapar(m.orcid)}" target="_blank" rel="noopener">${escapar(m.orcid)}</a></dd>` : ""}
                        <dt>Currículum</dt>
                        <dd>${cv ? `<a href="${cv}" target="_blank" rel="noopener">Ver CV</a>` : "No disponible por el momento"}</dd>
                    </dl>
                    ${cv ? `
                    <div class="perfil-botones">
                        <a class="boton" href="${cv}" download>Descargar CV</a>
                    </div>` : ""}
                </div>
            </div>`;
    }

    /* llenar el modal con el miembro seleccionado */
    modal.addEventListener("show.bs.modal", e => {
        const id = e.relatedTarget ? e.relatedTarget.dataset.id : location.hash.slice(1);
        const m = MIEMBROS.find(x => x.id === id);
        if (m) {
            llenarModal(m);
            history.replaceState(null, "", "#" + m.id);
        }
    });

    /* limpiar al cerrar */
    modal.addEventListener("hidden.bs.modal", () => {
        cuerpo.innerHTML = "";
        history.replaceState(null, "", location.pathname + location.search);
    });

    /* abrir directo si la url trae #id */
    window.addEventListener("load", () => {
        const id = location.hash.slice(1);
        if (id && lista.some(m => m.id === id)) {
            bootstrap.Modal.getOrCreateInstance(modal).show();
        }
    });
}
