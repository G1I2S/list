
let tareas = [
  { id: 1,  descripcion: "Hacer mercado",                  completada: true  },
  { id: 2,  descripcion: "Estudiar para la prueba",         completada: false },
  { id: 3,  descripcion: "Sacar a pasear a Tobby",          completada: false },
  { id: 4,  descripcion: "Hacer ejercicio 30 minutos",      completada: false },
  { id: 5,  descripcion: "Revisar correos del trabajo",     completada: false },
  { id: 6,  descripcion: "Preparar el almuerzo",            completada: true  },
  { id: 7,  descripcion: "Llamar al médico",                completada: false },
  { id: 8,  descripcion: "Leer 20 páginas del libro",       completada: false },
  { id: 9,  descripcion: "Pagar servicios públicos",        completada: false },
  { id: 10, descripcion: "Ordenar el escritorio",           completada: true  },
];

function renderTareas() {
  const lista = document.getElementById("listaTareas");
  lista.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const texto = document.createElement("span");
    texto.textContent = `${tarea.id} - ${tarea.descripcion}`;
    if (tarea.completada) texto.classList.add("realizada");

    const botones = document.createElement("div");

    const btnCompletar = document.createElement("button");
    btnCompletar.className = "btn btn-sm btn-success me-2";
    btnCompletar.textContent = tarea.completada ? "✔" : "☐";
    btnCompletar.onclick = () => cambiarEstado(index);

    const btnEliminar = document.createElement("button");
    btnEliminar.className = "btn btn-sm btn-danger";
    btnEliminar.textContent = "🗑";
    btnEliminar.onclick = () => eliminarTarea(index);

    botones.appendChild(btnCompletar);
    botones.appendChild(btnEliminar);

    li.appendChild(texto);
    li.appendChild(botones);
    lista.appendChild(li);
  });

  actualizarResumen();
}

function agregarTarea() {
  const input = document.getElementById("nuevaTarea");
  const descripcion = input.value.trim();
  if (descripcion === "") return;

  const nueva = {
    id: Date.now(),
    descripcion,
    completada: false
  };
  tareas.push(nueva);
  input.value = "";
  renderTareas();
}

function eliminarTarea(index) {
  tareas.splice(index, 1);
  renderTareas();
}

function cambiarEstado(index) {
  tareas[index].completada = !tareas[index].completada;
  renderTareas();
}

function actualizarResumen() {
  document.getElementById("total").textContent = tareas.length;
  const realizadas = tareas.filter(t => t.completada).length;
  document.getElementById("realizadas").textContent = realizadas;
}


renderTareas();