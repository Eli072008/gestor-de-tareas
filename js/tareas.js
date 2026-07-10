let tareas =
JSON.parse(localStorage.getItem("tareas")) || [];

let tareaEditando = null;

function guardarLocalStorage(){

    localStorage.setItem(
        "tareas",
        JSON.stringify(tareas)
    );

}

function guardarTarea(){

    let titulo =
    document.getElementById("titulo").value;

    if(titulo.trim() === ""){

        alert("Ingrese un título");
        return;

    }

    let descripcion =
    document.getElementById("descripcion").value;

    let prioridad =
    document.getElementById("prioridad").value;

    let fecha =
    document.getElementById("fechaLimite").value;

let nuevaTarea = {

    titulo: titulo,
    descripcion: descripcion,
    prioridad: prioridad,
    fecha: fecha,
    completada: tareaEditando !== null 
    ? tareas[tareaEditando].completada 
    : false

};


if(tareaEditando === null){

    // Crear nueva tarea
    tareas.push(nuevaTarea);


}else{

    // Modificar tarea existente
    tareas[tareaEditando] = nuevaTarea;

    tareaEditando = null;

}

guardarLocalStorage();

renderizarTareas();
actualizarPerfil();
cargarCalendario();

document.getElementById("titulo").value = "";
document.getElementById("descripcion").value = "";
document.getElementById("fechaLimite").value = "";

tareaEditando = null;

document.querySelector(".formulario h2").textContent =
"Nueva Tarea";

cerrarModal();
}

function cambiarEstado(indice){

    tareas[indice].completada =
    !tareas[indice].completada;

    guardarLocalStorage();

    renderizarTareas();

    cargarCalendario();

}
function eliminar(indice){

    if(confirm("¿Eliminar tarea?")){

        tareas.splice(indice,1);

        guardarLocalStorage();

        renderizarTareas();

        actualizarPerfil();

        cargarCalendario();

    }

}

function editarTarea(indice){

    tareaEditando = indice;

    document.getElementById("titulo").value =
    tareas[indice].titulo;

    document.getElementById("descripcion").value =
    tareas[indice].descripcion;

    document.getElementById("prioridad").value =
    tareas[indice].prioridad;

    document.getElementById("fechaLimite").value =
    tareas[indice].fecha;

    document.querySelector(".formulario h2").textContent =
    "Modificar Tarea";

    document.getElementById("modalTarea").style.display = "flex";

}

function actualizarDashboard(){

    let pendientes =
    tareas.filter(t => !t.completada).length;

    let completadas =
    tareas.filter(t => t.completada).length;


    let total = document.getElementById("total");
    let pend = document.getElementById("pendientes");
    let comp = document.getElementById("completadas");


    if(total){
        total.textContent = tareas.length;
    }

    if(pend){
        pend.textContent = pendientes;
    }

    if(comp){
        comp.textContent = completadas;
    }

}

function renderizarTareas(){

    let todas = document.getElementById("colTodas");
    let pendientes = document.getElementById("colPendientes");
    let completadas = document.getElementById("colCompletadas");


    if(!todas){
        return;
    }


    todas.innerHTML="";
    pendientes.innerHTML="";
    completadas.innerHTML="";


    tareas.forEach((tarea,index)=>{


        let html = `

        <div class="tarea">

            <input 
            type="checkbox"
            ${tarea.completada ? "checked" : ""}
            onchange="cambiarEstado(${index})">


            <strong>${tarea.titulo}</strong>


            <p>${tarea.descripcion}</p>


            <small>
                Prioridad: ${tarea.prioridad}
            </small>

            <br>


            <small>
                Fecha: ${tarea.fecha}
            </small>


            <div class="acciones">


                <button onclick="editarTarea(${index})">
                    Modificar
                </button>


                <button onclick="eliminar(${index})">
                    Eliminar
                </button>


            </div>


        </div>

        `;


        todas.innerHTML += html;


        if(tarea.completada){

            completadas.innerHTML += html;

        }else{

            pendientes.innerHTML += html;

        }


    });


    actualizarDashboard();

    actualizarPerfil();

    buscarTarea();

}

function actualizarPerfil(){

    let total =
    document.getElementById("perfilTotal");

    let pendientes =
    document.getElementById("perfilPendientes");

    let completadas =
    document.getElementById("perfilCompletadas");


    if(total){

        total.textContent = tareas.length;

    }


    if(pendientes){

        pendientes.textContent =
        tareas.filter(t=>!t.completada).length;

    }


    if(completadas){

        completadas.textContent =
        tareas.filter(t=>t.completada).length;

    }

}

function buscarTarea(){

    let buscador =
    document.getElementById("buscar");


    if(!buscador){
        return;
    }


    let texto =
    buscador.value.toLowerCase();


    document
    .querySelectorAll(".tarea")
    .forEach(tarea=>{

        tarea.style.display =
        tarea.innerText
        .toLowerCase()
        .includes(texto)
        ?
        "block"
        :
        "none";

    });

}
window.onload = function(){

    renderizarTareas();

    cargarCalendario();

    cargarPerfil();

}

function abrirModal(){

    if(tareaEditando === null){

        document.querySelector(".formulario h2").textContent =
        "Nueva Tarea";

        document.getElementById("titulo").value = "";
        document.getElementById("descripcion").value = "";
        document.getElementById("prioridad").selectedIndex = 0;
        document.getElementById("fechaLimite").value = "";

    }

    document.getElementById("modalTarea").style.display =
    "flex";

}

function cerrarModal(){

    document.getElementById("modalTarea")
    .style.display = "none";

}

function cargarCalendario(){

    let lista = document.getElementById("listaCalendario");

    if(!lista) return;

    lista.innerHTML="";

    // Limpia todas las marcas del calendario
    for(let i=1;i<=31;i++){

        let celda=document.getElementById("dia"+i);

        if(celda){

            celda.classList.remove("diaTarea");

        }

    }

    let tareasConFecha=tareas.filter(t=>t.fecha!="");

    if(tareasConFecha.length==0){

        lista.innerHTML="<p>No hay tareas programadas.</p>";
        return;

    }

    tareasConFecha.forEach(t=>{

        lista.innerHTML += `
        <p>
        📌 <strong>${t.titulo}</strong><br>
        📅 ${t.fecha}
        </p>
        `;

        let fecha=new Date(t.fecha);

        let dia=fecha.getDate();

        let celda=document.getElementById("dia"+dia);

        if(celda){

            celda.classList.add("diaTarea");

        }

    });
}

function abrirPerfil(){

    document.getElementById("nombrePerfil").value =
    document.getElementById("nombreUsuario").textContent;

    document.getElementById("correoPerfil").value =
    document.getElementById("correoUsuario").textContent;

    document.getElementById("cargoPerfil").value =
    document.getElementById("cargoUsuario").textContent;

    document.getElementById("modalPerfil").style.display="flex";

}

function cerrarPerfil(){

    document.getElementById("modalPerfil").style.display="none";

}

function guardarPerfil(){

    let nombre =
    document.getElementById("nombrePerfil").value;

    let correo =
    document.getElementById("correoPerfil").value;

    let cargo =
    document.getElementById("cargoPerfil").value;

    let archivo =
    document.getElementById("fotoPerfil").files[0];

    document.getElementById("nombreUsuario").textContent = nombre;
    document.getElementById("correoUsuario").textContent = correo;
    document.getElementById("cargoUsuario").textContent = cargo;

    if(archivo){

        let lector = new FileReader();

        lector.onload = function(e){

            let imagen = e.target.result;

            document.getElementById("fotoUsuario").src = imagen;

            localStorage.setItem("perfil",JSON.stringify({

                nombre:nombre,
                correo:correo,
                cargo:cargo,
                foto:imagen

            }));

        };

        lector.readAsDataURL(archivo);

    }else{

        let perfil =
        JSON.parse(localStorage.getItem("perfil")) || {};

        localStorage.setItem("perfil",JSON.stringify({

            nombre:nombre,
            correo:correo,
            cargo:cargo,
            foto:perfil.foto || ""

        }));

    }

    cerrarPerfil();

}

function cargarPerfil(){

    let perfil =
    JSON.parse(localStorage.getItem("perfil"));

    if(!perfil) return;

    document.getElementById("nombreUsuario").textContent =
    perfil.nombre;

    document.getElementById("correoUsuario").textContent =
    perfil.correo;

    document.getElementById("cargoUsuario").textContent =
    perfil.cargo;

    if(perfil.foto){

        document.getElementById("fotoUsuario").src =
        perfil.foto;

    }

}