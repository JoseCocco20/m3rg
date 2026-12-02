/* Filtro por anio en articulos.html. Los anios salen de los titulos id="anio-XXXX". */

(function () {
    const select = document.getElementById("filtro-anio");
    if (!select) return;

    const botonTodos = document.getElementById("filtro-todos");
    const total = document.getElementById("filtro-total");
    const titulos = [...document.querySelectorAll('.nodo-titulo[id^="anio-"]')];

    /* titulo del anio y su lista */
    const anios = titulos.map(t => ({
        anio: t.id.replace("anio-", ""),
        titulo: t,
        lista: t.nextElementSibling,
        cantidad: t.nextElementSibling ? t.nextElementSibling.children.length : 0
    }));

    const totalArticulos = anios.reduce((suma, a) => suma + a.cantidad, 0);

    anios.forEach(a => {
        const op = document.createElement("option");
        op.value = a.anio;
        op.textContent = `${a.anio} (${a.cantidad})`;
        select.appendChild(op);
    });

    function filtrar(valor) {
        anios.forEach(a => {
            const visible = valor === "todos" || valor === a.anio;
            a.titulo.hidden = !visible;
            if (a.lista) a.lista.hidden = !visible;
        });
        if (valor === "todos") {
            total.textContent = `${totalArticulos} artículos publicados`;
            botonTodos.hidden = true;
        } else {
            const a = anios.find(x => x.anio === valor);
            total.textContent = `${a.cantidad} ${a.cantidad === 1 ? "artículo" : "artículos"} en ${valor} · ${totalArticulos} en total`;
            botonTodos.hidden = false;
        }
    }

    select.addEventListener("change", () => filtrar(select.value));
    botonTodos.addEventListener("click", () => {
        select.value = "todos";
        filtrar("todos");
    });

    /* al cargar se muestran todos */
    select.value = "todos";
    filtrar("todos");
})();
