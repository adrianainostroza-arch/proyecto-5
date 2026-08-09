
// PASO 1: orientación a objetos


class Tarea {
  constructor(id, descripcion) {
    this.id = id;
    this.descripcion = descripcion;
    this.estado = "pendiente"; // todas las tareas nacen "pendiente"
    this.fecha = new Date().toLocaleDateString();
  }

  // Método normal (sin arrow function) para cambiar el estado
  cambiarEstado() {
    if (this.estado === "pendiente") {
      this.estado = "completada";
    } else {
      this.estado = "pendiente";
    }
  }
}

// Esta clase administra TODAS las tareas: la lista completa.
class GestorTareas {
  constructor() {
    this.tareas = []; // arranca vacía
  }

  agregarTarea(tarea) {
    this.tareas.push(tarea);
  }

  eliminarTarea(id) {
    // filter() devuelve un array nuevo, sin la tarea que tiene ese id
    this.tareas = this.tareas.filter(function (tarea) {
      return tarea.id !== id;
    });
  }

  buscarTarea(id) {
    // find() devuelve la primera tarea que cumple la condición
    return this.tareas.find(function (tarea) {
      return tarea.id === id;
    });
  }
}

// Creamos UN solo gestor para toda la aplicación
const gestor = new GestorTareas();


// ==========================================
// PASO 2: CARACTERÍSTICAS DE ES6+
// ==========================================
// Ya usamos varias arriba: class, const, template literals.
// Acá dejamos ejemplos sueltos, simples, para que quede claro
// cada uno por separado.

// let y const (en vez de var)
const mensajeBienvenida = "Bienvenido a TaskFlow";
let vecesQueSeAbrioLaApp = 1;

// Template literal: para armar texto con variables adentro
const saludo = `${mensajeBienvenida}. Sesión número ${vecesQueSeAbrioLaApp}.`;

// Arrow function simple
const sumarDos = (numero) => numero + 2;

// Destructuring: sacar propiedades de un objeto en variables sueltas
const tareaDeEjemplo = { id: 1, descripcion: "Ejemplo", estado: "pendiente" };
const { descripcion, estado } = tareaDeEjemplo;

// Spread: unir dos arrays en uno nuevo
const listaA = ["tarea 1"];
const listaB = ["tarea 2"];
const listaJunta = [...listaA, ...listaB];


// ==========================================
// PASO 3: EVENTOS Y MANIPULACIÓN DEL DOM
// ==========================================

// Guardamos en variables los elementos del HTML que vamos a usar
const formulario = document.getElementById("formulario");
const campoDescripcion = document.getElementById("campoDescripcion");
const listaDeTareas = document.getElementById("listaDeTareas");
const mensajeAyuda = document.getElementById("mensajeAyuda");
const botonImportar = document.getElementById("botonImportar");

// Esta función dibuja TODAS las tareas del gestor en la pantalla
function mostrarTareasEnPantalla() {
  // Primero borramos lo que había, para no duplicar
  listaDeTareas.innerHTML = "";

  for (let i = 0; i < gestor.tareas.length; i++) {
    const tarea = gestor.tareas[i];

    const elementoLi = document.createElement("li");
    if (tarea.estado === "completada") {
      elementoLi.classList.add("completada");
    }

    // Usamos template literals para armar el HTML de cada tarea
    elementoLi.innerHTML = `
      <span><strong>${tarea.descripcion}</strong> <small>(${tarea.fecha})</small></span>
      <div>
        <button class="botonEstado" data-id="${tarea.id}">
          ${tarea.estado === "completada" ? "Deshacer" : "Completar"}
        </button>
        <button class="botonEliminar" data-id="${tarea.id}">Eliminar</button>
      </div>
    `;

    listaDeTareas.appendChild(elementoLi);
  }
}

// Evento SUBMIT: se dispara cuando el usuario aprieta "Agregar"
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  const texto = campoDescripcion.value.trim();
  if (texto === "") {
    return; // si no escribió nada, no hacemos nada
  }

  campoDescripcion.value = "";
  mensajeAyuda.textContent = "Agregando tarea...";

  // Llamamos a la función asíncrona que vamos a ver en el Paso 4
  agregarTareaConEspera(texto);
});

// Evento KEYUP: se dispara cada vez que el usuario suelta una tecla
campoDescripcion.addEventListener("keyup", function () {
  const cantidadDeLetras = campoDescripcion.value.length;
  if (cantidadDeLetras > 0) {
    mensajeAyuda.textContent = `Escribiste ${cantidadDeLetras} caracteres`;
  } else {
    mensajeAyuda.textContent = "";
  }
});

// Evento CLICK: usamos "delegación", o sea, escuchamos en la lista completa
// en vez de poner un evento en cada botón (¡son muchos menos líneas!)
listaDeTareas.addEventListener("click", function (evento) {
  const idClickeado = Number(evento.target.dataset.id);

  if (evento.target.classList.contains("botonEliminar")) {
    gestor.eliminarTarea(idClickeado);
    mostrarTareasEnPantalla();
    guardarTareasEnLocalStorage();
  }

  if (evento.target.classList.contains("botonEstado")) {
    const tarea = gestor.buscarTarea(idClickeado);
    if (tarea) {
      tarea.cambiarEstado();
      mostrarTareasEnPantalla();
      guardarTareasEnLocalStorage();
    }
  }
});

// Evento MOUSEOVER / MOUSEOUT: cambia el color del botón al pasar el mouse
botonImportar.addEventListener("mouseover", function () {
  botonImportar.style.borderColor = "#5eead4";
});
botonImportar.addEventListener("mouseout", function () {
  botonImportar.style.borderColor = "#262b3a";
});


// ==========================================
// PASO 4: JAVASCRIPT ASÍNCRONO
// ==========================================
// "Asíncrono" quiere decir que el código no espera parado:
// sigue haciendo otras cosas mientras espera el resultado.

// Muestra una notificación flotante, y la esconde sola después
function mostrarNotificacion(mensaje) {
  const caja = document.getElementById("cajaNotificacion");
  caja.textContent = mensaje;
  caja.classList.remove("oculta");

  // setTimeout: ejecuta algo UNA vez, después de X milisegundos
  setTimeout(function () {
    caja.classList.add("oculta");
  }, 3000); // se esconde después de 3 segundos
}

// Simula que "guardar la tarea" tarda un poquito, como pasaría
// si tuviéramos que esperar la respuesta de un servidor real.
function agregarTareaConEspera(descripcion) {
  setTimeout(function () {
    const nuevaTarea = new Tarea(Date.now(), descripcion);
    gestor.agregarTarea(nuevaTarea);

    mensajeAyuda.textContent = "";
    mostrarTareasEnPantalla();
    guardarTareasEnLocalStorage();
    mostrarNotificacion("Tarea agregada con éxito");
  }, 1000); // simula 1 segundo de espera
}


// ==========================================
// PASO 5: CONSUMO DE APIS CON JAVASCRIPT
// ==========================================

// async/await: nos deja escribir código asíncrono como si fuera
// paso a paso normal, usando "await" para esperar cada resultado.
async function traerTareasDeInternet() {
  try {
    // fetch() pide datos a una API externa
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=3");

    if (!respuesta.ok) {
      throw new Error("Hubo un problema al conectar con la API");
    }

    const datos = await respuesta.json();

    // Por cada dato que vino de la API, creamos una Tarea nueva
    for (let i = 0; i < datos.length; i++) {
      const item = datos[i];
      const nuevaTarea = new Tarea(Date.now() + i, item.title);
      gestor.agregarTarea(nuevaTarea);
    }

    mostrarTareasEnPantalla();
    guardarTareasEnLocalStorage();
    mostrarNotificacion("Se importaron tareas de la API");
  } catch (error) {
    // Si algo salió mal (sin internet, servidor caído, etc.)
    console.error("Error:", error);
    alert("No se pudieron traer las tareas. Probá de nuevo.");
  }
}

botonImportar.addEventListener("click", traerTareasDeInternet);


// Guardamos las tareas en localStorage cada vez que la lista cambia,
// para no perderlas si se cierra la página.
function guardarTareasEnLocalStorage() {
  localStorage.setItem("taskflow_tareas", JSON.stringify(gestor.tareas));
}

// Recuperamos las tareas guardadas cuando se abre la página
function cargarTareasDesdeLocalStorage() {
  const datosGuardados = localStorage.getItem("taskflow_tareas");
  if (datosGuardados) {
    const arrayGuardado = JSON.parse(datosGuardados);
    for (let i = 0; i < arrayGuardado.length; i++) {
      const t = arrayGuardado[i];
      const tareaRecuperada = new Tarea(t.id, t.descripcion);
      tareaRecuperada.estado = t.estado;
      tareaRecuperada.fecha = t.fecha;
      gestor.agregarTarea(tareaRecuperada);
    }
  }
}


// ==========================================
// INICIO DE LA APLICACIÓN
// ==========================================
cargarTareasDesdeLocalStorage();
mostrarTareasEnPantalla();

