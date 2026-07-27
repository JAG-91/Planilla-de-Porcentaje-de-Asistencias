// ==========================================
// PLANILLA DE PORCENTAJE DE INASISTENCIAS
// script.js
// Parte 1
// ==========================================

// ---------- Variables ----------

let alumnos = [];

let indiceEdicion = null;

let columnaOrden = null;

let ascendente = true;

let planillas = {};

let planillaActual = "Principal";

let seleccionados = new Set();

let estadoAnterior = null;

let alumnosSeleccionados = [];

// ---------- Elementos ----------

const totalClasesInput = document.getElementById("totalClases");

const nombreInput = document.getElementById("nombre");

const apellidoInput = document.getElementById("apellido");

const inasistenciasInput = document.getElementById("inasistencias");

const btnAgregar = document.getElementById("btnAgregar");

const cuerpoTabla = document.getElementById("cuerpoTabla");

const buscador = document.getElementById("buscarAlumno");

const toast = document.getElementById("toast");

const selectorPlanilla = document.getElementById("selectorPlanilla");

const nombrePlanilla = document.getElementById("nombrePlanilla");

// Estadísticas

const cantidadAlumnos = document.getElementById("cantidadAlumnos");

const promedioCurso = document.getElementById("promedioCurso");

const mayorPorcentaje = document.getElementById("mayorPorcentaje");

const menorPorcentaje = document.getElementById("menorPorcentaje");

const ultimaModificacion = document.getElementById("ultimaModificacion");

// Elementos para selección múltiple

const seleccionarTodo = document.getElementById("seleccionarTodo");

const btnEliminarSeleccionados = document.getElementById("btnEliminarSeleccionados");

const btnDeshacer = document.getElementById("btnDeshacer");

// ---------- Inicio ----------

document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {

    cargarDatos();

    renderizarTabla();

    actualizarEstadisticas();

}

// ---------- Eventos ----------

btnAgregar.addEventListener("click", agregarAlumno);

document.getElementById("btnNuevaPlanilla").addEventListener("click", crearPlanilla);

document.getElementById("btnEliminarPlanilla").addEventListener("click", eliminarPlanillaCompleta);

document.getElementById("btnImprimir").addEventListener("click", abrirModalImprimir);

// Print modal elements
const modalImprimir = document.getElementById("modalImprimir");
const institucionInput = document.getElementById("institucion");
const logoInstitucionInput = document.getElementById("logoInstitucion");
const cursoImprimir = document.getElementById("cursoImprimir");
const divisionImprimir = document.getElementById("divisionImprimir");
const cicloImprimir = document.getElementById("cicloImprimir");
const periodoImprimir = document.getElementById("periodoImprimir");
const docenteImprimir = document.getElementById("docenteImprimir");
const fechaImpresion = document.getElementById("fechaImpresion");
const observacionesImprimir = document.getElementById("observacionesImprimir");
const confirmarImprimir = document.getElementById("confirmarImprimir");
const cancelarImprimir = document.getElementById("cancelarImprimir");

// Modal event listeners
logoInstitucionInput.addEventListener('change', e => manejarLogoCarga(e.target.files && e.target.files[0]));
confirmarImprimir.addEventListener('click', prepararImpresion);
cancelarImprimir.addEventListener('click', cancelarImpresion);

// Persist institutional inputs (fechaImpresion intentionally not persisted)
institucionInput.addEventListener('input', guardarDatosInstitucionales);
cursoImprimir.addEventListener('input', guardarDatosInstitucionales);
divisionImprimir.addEventListener('input', guardarDatosInstitucionales);
cicloImprimir.addEventListener('input', guardarDatosInstitucionales);
periodoImprimir.addEventListener('input', guardarDatosInstitucionales);
docenteImprimir.addEventListener('input', guardarDatosInstitucionales);
observacionesImprimir.addEventListener('input', guardarDatosInstitucionales);

selectorPlanilla.addEventListener("change", cambiarPlanilla);

seleccionarTodo.addEventListener("change", toggleSeleccionarTodos);

btnEliminarSeleccionados.addEventListener("click", eliminarSeleccionados);

btnDeshacer.addEventListener("click", deshacer);

totalClasesInput.addEventListener("input", () => {

    guardarDatos();

    renderizarTabla();

    actualizarEstadisticas();

});

// ---------- Agregar alumno ----------

// -----------------------------
// Institutional data and printing
// -----------------------------

function guardarDatosInstitucionales() {
    const datos = {
        institucion: institucionInput.value.trim(),
        logo: logoInstitucionInput._dataUrl || null,
        curso: cursoImprimir.value.trim(),
        division: divisionImprimir.value.trim(),
        ciclo: cicloImprimir.value.trim(),
        periodo: periodoImprimir.value.trim(),
        docente: docenteImprimir.value.trim(),
        observaciones: observacionesImprimir.value.trim()
    };
    localStorage.setItem('datosInstitucionales', JSON.stringify(datos));
}

function cargarDatosInstitucionales() {
    const raw = localStorage.getItem('datosInstitucionales');
    if (!raw) return;
    try {
        const datos = JSON.parse(raw);
        institucionInput.value = datos.institucion || '';
        cursoImprimir.value = datos.curso || '';
        divisionImprimir.value = datos.division || '';
        cicloImprimir.value = datos.ciclo || '';
        periodoImprimir.value = datos.periodo || '';
        docenteImprimir.value = datos.docente || '';
        observacionesImprimir.value = datos.observaciones || '';
        if (datos.logo) {
            logoInstitucionInput._dataUrl = datos.logo;
        }
    } catch (e) {
        console.error('Error cargando datos institucionales', e);
    }
}

function manejarLogoCarga(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (e) {
        logoInstitucionInput._dataUrl = e.target.result;
        guardarDatosInstitucionales();
    };
    reader.readAsDataURL(file);
}

function abrirModalImprimir() {
    cargarDatosInstitucionales();
    // set default fechaImpresion to today if empty
    if (!fechaImpresion.value) {
        const hoy = new Date();
        fechaImpresion.value = hoy.toISOString().slice(0,10);
    }
    modalImprimir.classList.remove('oculto');
}

function cancelarImpresion() {
    modalImprimir.classList.add('oculto');
}

function prepararImpresion() {
    // Save institutional data
    guardarDatosInstitucionales();

    // Build print container
    let cont = document.getElementById('impresionContenido');
    if (cont) cont.remove();
    cont = document.createElement('div');
    cont.id = 'impresionContenido';
    cont.className = 'impresion-contenedor';

    const datos = JSON.parse(localStorage.getItem('datosInstitucionales') || '{}');

    const header = document.createElement('div');
    header.className = 'impresion-encabezado';

    if (datos.logo) {
        const img = document.createElement('img');
        img.src = datos.logo;
        img.alt = 'Logo';
        header.appendChild(img);
    }

    const txt = document.createElement('div');
    txt.className = 'datos';
    const h1 = document.createElement('h2');
    h1.textContent = datos.institucion || '';
    h1.style.margin = '0';
    const info = document.createElement('div');
    info.innerHTML = `
        <strong>Curso:</strong> ${datos.curso || ''} &nbsp; 
        <strong>División:</strong> ${datos.division || ''} &nbsp; 
        <strong>Ciclo:</strong> ${datos.ciclo || ''} &nbsp; 
        <strong>Período:</strong> ${datos.periodo || ''} &nbsp; 
        <strong>Docente:</strong> ${datos.docente || ''} &nbsp; 
        <strong>Fecha impresión:</strong> ${fechaImpresion.value || ''}
    `;
    txt.appendChild(h1);
    txt.appendChild(info);
    header.appendChild(txt);

    cont.appendChild(header);

    // summary info
    const resumen = document.createElement('div');
    resumen.style.margin = '8px 0 12px 0';
    resumen.innerHTML = `<strong>Clases efectivas:</strong> ${totalClasesInput.value || '-'} &nbsp; <strong>Alumnos:</strong> ${alumnos.length}`;
    cont.appendChild(resumen);

    // observaciones
    if (datos.observaciones) {
        const obs = document.createElement('div');
        obs.style.marginTop = '12px';
        obs.innerHTML = `<strong>Observaciones:</strong> ${datos.observaciones}`;
        cont.appendChild(obs);
    }

    // footer signature
    const footer = document.createElement('footer');
    footer.className = 'print-footer';
    footer.innerHTML = `<div style="margin-top:28px;">______________________________<br>Firma del docente</div>`;
    cont.appendChild(footer);

    document.body.appendChild(cont);

    // Close modal and trigger print
    modalImprimir.classList.add('oculto');
    setTimeout(() => {
        window.print();
        // cleanup after print
        setTimeout(() => { const c = document.getElementById('impresionContenido'); if (c) c.remove(); }, 1000);
    }, 200);
}

function agregarAlumno() {

    const clases = Number(totalClasesInput.value);

    if (clases <= 0 || isNaN(clases)) {

        mostrarToast("Ingrese la cantidad total de clases efectivas.");

        return;

    }

    const inasistencias = Number(inasistenciasInput.value);

    if (isNaN(inasistencias)) {

        mostrarToast("Ingrese las inasistencias.");

        return;

    }

    if (inasistencias < 0) {

        mostrarToast("Las inasistencias no pueden ser negativas.");

        return;

    }

    if (inasistencias > clases) {

        mostrarToast("Las inasistencias superan las clases.");

        return;

    }

    guardarEstadoAnterior();

    alumnos.push({

        nombre: nombreInput.value.trim(),

        apellido: apellidoInput.value.trim(),

        inasistencias: inasistencias

    });

    limpiarFormulario();

    guardarDatos();

    renderizarTabla();

    actualizarEstadisticas();

    mostrarToast("Alumno agregado.");

}

// ---------- Limpiar formulario ----------

function limpiarFormulario(){

    document.getElementById("nombre").value = "";

    document.getElementById("apellido").value = "";

    document.getElementById("inasistencias").value = "";

    document.getElementById("nombre").focus();

}

// ---------- Calcular porcentaje ----------

function calcularPorcentaje(inasistencias) {

    const clases = Number(totalClasesInput.value);

    if (clases <= 0) return 0;

    return (inasistencias / clases) * 100;

}

// ---------- Clase CSS ----------

function clasePorcentaje(valor) {

    if (valor <= 10) return "porcentaje-alto";

    if (valor <= 25) return "porcentaje-medio";

    return "porcentaje-bajo";

}

// ---------- Renderizar ----------

function renderizarTabla(lista = alumnos) {

    cuerpoTabla.innerHTML = "";

    lista.forEach((alumno, indice) => {

        const indiceAlumno = alumnos.indexOf(alumno);

        const porcentaje = calcularPorcentaje(alumno.inasistencias);

        const fila = document.createElement("tr");

        const esSeleccionado = seleccionados.has(indiceAlumno);

        if (esSeleccionado) fila.classList.add("seleccionada");

        fila.innerHTML = `

            <td class="colCheck">

                <input type="checkbox" class="chkAlumno" data-indice="${indiceAlumno}" ${esSeleccionado ? "checked" : ""}>

            </td>

            <td>${indice + 1}</td>

            <td>${alumno.nombre}</td>

            <td>${alumno.apellido}</td>

            <td>${alumno.inasistencias}</td>

            <td class="${clasePorcentaje(porcentaje)}">

                ${Math.round(porcentaje)}%

            </td>

            <td>

                <button
                    class="btnEditar"
                    onclick="abrirEdicion(${indiceAlumno})">

                    ✏️

                </button>

                <button
                    class="btnEliminar"
                    onclick="eliminarAlumnoConConfirmacion(${indiceAlumno})">

                    🗑️

                </button>

            </td>

        `;

        cuerpoTabla.appendChild(fila);

    });

    // Agregar listeners a los checkboxes
    document.querySelectorAll(".chkAlumno").forEach(chk => {

        chk.addEventListener("change", (e) => {

            const indice = parseInt(e.target.dataset.indice);

            if (e.target.checked) {

                seleccionados.add(indice);

            } else {

                seleccionados.delete(indice);

            }

            actualizarEstadoBotones();

            renderizarTabla(lista);

        });

    });

    actualizarEstadoBotones();

}

function mostrarToast(mensaje) {

    toast.textContent = mensaje;

    toast.classList.add("mostrar");

    clearTimeout(mostrarToast.temporizador);

    mostrarToast.temporizador = setTimeout(() => {

        toast.classList.remove("mostrar");

    }, 2500);

}

// ---------- Estadísticas ----------

function actualizarEstadisticas() {

    cantidadAlumnos.textContent = alumnos.length;

    if (alumnos.length === 0) {

        promedioCurso.textContent = "0%";

        mayorPorcentaje.textContent = "-";

        menorPorcentaje.textContent = "-";

        ultimaModificacion.textContent = "—";

        return;

    }

    let suma = 0;

    let mayor = -1;

    let menor = 101;

    alumnos.forEach(a => {

        const p = calcularPorcentaje(a.inasistencias);

        suma += p;

        if (p > mayor) mayor = p;

        if (p < menor) menor = p;

    });

    promedioCurso.textContent =

        Math.round(suma / alumnos.length) + "%";

    mayorPorcentaje.textContent =

        Math.round(mayor) + "%";

    menorPorcentaje.textContent =

        Math.round(menor) + "%";

    ultimaModificacion.textContent = obtenerFechaModificacion();

}

function obtenerFechaModificacion() {

    if (!planillas[planillaActual]) return "—";

    const fecha = planillas[planillaActual].ultimaModificacion;

    if (!fecha) return "—";

    const d = new Date(fecha);

    return d.toLocaleDateString("es-ES") + " " + d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

}

// ---------- LocalStorage ----------

function guardarDatos() {

    planillas[planillaActual] = {

        alumnos: alumnos,

        clases: totalClasesInput.value,

        ultimaModificacion: new Date().toISOString()

    };

    localStorage.setItem("planillas", JSON.stringify(planillas));

    actualizarEstadisticas();

}

function guardarEstadoAnterior() {

    estadoAnterior = {

        alumnos: JSON.parse(JSON.stringify(alumnos)),

        totalClases: totalClasesInput.value

    };

    btnDeshacer.disabled = false;

}

function cargarDatos() {

    const datosGuardados = localStorage.getItem("planillas");

    if (datosGuardados) {

        try {

            planillas = JSON.parse(datosGuardados);

            planillaActual = localStorage.getItem("planillaActual") || Object.keys(planillas)[0];

            if (!planillas[planillaActual]) {

                planillaActual = Object.keys(planillas)[0] || "Principal";

                if (!planillas[planillaActual]) {

                    planillas[planillaActual] = { alumnos: [], clases: "" };

                }

            }

            cargarPlanillaActual();

        } catch (e) {

            console.error("Error al cargar datos", e);

            planillas = { "Principal": { alumnos: [], clases: "" } };

            planillaActual = "Principal";

        }

    } else {

        const datos = localStorage.getItem("alumnos");

        const clases = localStorage.getItem("clases");

        alumnos = datos ? JSON.parse(datos).map(normalizarAlumno) : [];

        totalClasesInput.value = clases || "";

        planillas[planillaActual] = {

            alumnos: alumnos,

            clases: totalClasesInput.value,

            ultimaModificacion: new Date().toISOString()

        };

        guardarDatos();

    }

    actualizarSelectorPlanillas();
    // Cargar datos institucionales si existen
    cargarDatosInstitucionales();

}

function normalizarAlumno(alumno) {

    return {

        nombre: alumno.nombre || "",

        apellido: alumno.apellido || "",

        inasistencias: Number(alumno.inasistencias ?? alumno.asistencias ?? 0)

    };

}

function cargarPlanillaActual() {

    const planilla = planillas[planillaActual] || { alumnos: [], clases: "" };

    alumnos = (planilla.alumnos || []).map(normalizarAlumno);

    totalClasesInput.value = planilla.clases || "";

    buscador.value = "";

}

function actualizarSelectorPlanillas() {

    selectorPlanilla.innerHTML = "";

    Object.keys(planillas).forEach(nombre => {

        const opcion = document.createElement("option");

        opcion.value = nombre;

        opcion.textContent = nombre;

        opcion.selected = nombre === planillaActual;

        selectorPlanilla.appendChild(opcion);

    });

}

function cambiarPlanilla() {

    guardarDatos();

    planillaActual = selectorPlanilla.value;

    localStorage.setItem("planillaActual", planillaActual);

    seleccionados.clear();

    cargarPlanillaActual();

    buscador.value = "";

    renderizarTabla();

    actualizarEstadisticas();

}

function crearPlanilla() {

    const nombre = nombrePlanilla.value.trim();

    if (!nombre) {

        mostrarToast("Ingrese un nombre para la planilla.");

        return;

    }

    if (planillas[nombre]) {

        mostrarToast("Ya existe una planilla con ese nombre.");

        return;

    }

    guardarDatos();

    planillaActual = nombre;

    planillas[planillaActual] = { alumnos: [], clases: "", ultimaModificacion: new Date().toISOString() };

    localStorage.setItem("planillaActual", planillaActual);

    guardarDatos();

    nombrePlanilla.value = "";

    seleccionados.clear();

    cargarPlanillaActual();

    actualizarSelectorPlanillas();

    renderizarTabla();

    actualizarEstadisticas();

    mostrarToast("Planilla creada.");

}


function eliminarPlanillaCompleta() {

    const nombrePlanilla = planillaActual;

    if (Object.keys(planillas).length === 1) {

        mostrarToast("No se puede eliminar la única planilla. Cree una nueva primero.");

        return;

    }

    if (!confirm(`¿Está seguro de que desea eliminar la planilla "${nombrePlanilla}"?\n\nEsta acción es irreversible.`)) return;

    delete planillas[nombrePlanilla];

    localStorage.setItem("planillas", JSON.stringify(planillas));

    planillaActual = Object.keys(planillas)[0];

    localStorage.setItem("planillaActual", planillaActual);

    seleccionados.clear();

    cargarPlanillaActual();

    actualizarSelectorPlanillas();

    renderizarTabla();

    actualizarEstadisticas();

    mostrarToast(`Planilla "${nombrePlanilla}" eliminada.`);

}


// ==========================================
// PARTE 3B.1
// Edición, eliminación, búsqueda y ordenamiento
// ==========================================

// ---------- Modal ----------

const modal = document.getElementById("modalEditar");

const editarNombre = document.getElementById("editarNombre");

const editarApellido = document.getElementById("editarApellido");

const editarInasistencias = document.getElementById("editarInasistencias");

const guardarEdicion = document.getElementById("guardarEdicion");

const cancelarEdicion = document.getElementById("cancelarEdicion");

// ---------- Abrir edición ----------

function abrirEdicion(indice){

    indiceEdicion = indice;

    const alumno = alumnos[indice];

    editarNombre.value = alumno.nombre;

    editarApellido.value = alumno.apellido;

    editarInasistencias.value = alumno.inasistencias;

    modal.classList.remove("oculto");

}

// ---------- Cancelar ----------

cancelarEdicion.addEventListener("click", ()=>{

    modal.classList.add("oculto");

});

// ---------- Guardar ----------

guardarEdicion.addEventListener("click", ()=>{

    const clases = Number(totalClasesInput.value);

    const inasistencias = Number(editarInasistencias.value);

    if(isNaN(inasistencias)){

        mostrarToast("Ingrese las inasistencias.");

        return;

    }

    if(inasistencias<0){

        mostrarToast("Las inasistencias no pueden ser negativas.");

        return;

    }

    if(inasistencias>clases){

        mostrarToast("Las inasistencias superan las clases.");

        return;

    }

    guardarEstadoAnterior();

    alumnos[indiceEdicion]={

        nombre:editarNombre.value.trim(),

        apellido:editarApellido.value.trim(),

        inasistencias:inasistencias

    };

    guardarDatos();

    renderizarTabla();

    actualizarEstadisticas();

    modal.classList.add("oculto");

    mostrarToast("Alumno actualizado.");

});

// ---------- Eliminar ----------

function eliminarAlumnoConConfirmacion(indice){

    if(!confirm("¿Está seguro de que desea eliminar este alumno?")) return;

    guardarEstadoAnterior();

    alumnos.splice(indice, 1);

    seleccionados.delete(indice);

    guardarDatos();

    renderizarTabla();

    actualizarEstadisticas();

    mostrarToast("Alumno eliminado.");

}

function eliminarSeleccionados() {

    if (seleccionados.size === 0) {

        mostrarToast("No hay alumnos seleccionados.");

        return;

    }

    if (!confirm(`¿Está seguro de que desea eliminar ${seleccionados.size} alumno(s)?`)) return;

    guardarEstadoAnterior();

    const indices = Array.from(seleccionados).sort((a, b) => b - a);

    indices.forEach(i => alumnos.splice(i, 1));

    seleccionados.clear();

    guardarDatos();

    renderizarTabla();

    actualizarEstadisticas();

    mostrarToast(`${indices.length} alumno(s) eliminado(s).`);

}

// ---------- Buscador ----------

buscador.addEventListener("input", filtrarTabla);

function filtrarTabla(){

    const texto = buscador.value
                    .toLowerCase()
                    .trim();

    const filtrados = alumnos.filter(a=>{

        return (

            a.nombre.toLowerCase().includes(texto)

            ||

            a.apellido.toLowerCase().includes(texto)

        );

    });

    renderizarTabla(filtrados);

}

// ---------- Ordenamiento ----------

document

.querySelectorAll(".ordenable")

.forEach(th=>{

    th.addEventListener("click",()=>{

        ordenar(th.dataset.columna);

    });

});

function ordenar(columna){

    if(columnaOrden===columna){

        ascendente=!ascendente;

    }else{

        columnaOrden=columna;

        ascendente=true;

    }

    alumnos.sort((a,b)=>{

        let A;

        let B;

        switch(columna){

            case "nombre":

                A=a.nombre.toLowerCase();

                B=b.nombre.toLowerCase();

                break;

            case "apellido":

                A=a.apellido.toLowerCase();

                B=b.apellido.toLowerCase();

                break;

            case "inasistencias":

                A=a.inasistencias;

                B=b.inasistencias;

                break;

            case "porcentaje":

                A=calcularPorcentaje(a.inasistencias);

                B=calcularPorcentaje(b.inasistencias);

                break;

        }

        if(A<B) return ascendente?-1:1;

        if(A>B) return ascendente?1:-1;

        return 0;

    });

    guardarDatos();

    renderizarTabla();

}

// ---------- Cerrar modal haciendo clic afuera ----------

window.addEventListener("click",(e)=>{

    if(e.target===modal){

        modal.classList.add("oculto");

    }

});

// ==========================================
// NUEVAS FUNCIONES
// Sistema de undo, checkboxes y mejoras
// ==========================================

function deshacer() {

    if (!estadoAnterior) {

        mostrarToast("No hay acción para deshacer.");

        return;

    }

    alumnos = JSON.parse(JSON.stringify(estadoAnterior.alumnos));

    totalClasesInput.value = estadoAnterior.totalClases;

    estadoAnterior = null;

    seleccionados.clear();

    guardarDatos();

    renderizarTabla();

    actualizarEstadisticas();

    mostrarToast("Acción deshecha.");

}

function toggleSeleccionarTodos() {

    if (seleccionarTodo.checked) {

        alumnos.forEach((_, indice) => seleccionados.add(indice));

    } else {

        seleccionados.clear();

    }

    renderizarTabla();

    actualizarEstadoBotones();

}

function actualizarEstadoBotones() {

    const haySeleccionados = seleccionados.size > 0;

    btnEliminarSeleccionados.disabled = !haySeleccionados;

    seleccionarTodo.checked = seleccionados.size === alumnos.length && alumnos.length > 0;

}