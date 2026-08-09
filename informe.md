Explicación 
POO (Paso 1): Definimos las clases Tarea y GestorTareas. La clase Tarea modela los datos y comportamientos individuales, mientras que GestorTareas administra el listado general.

Sintaxis ES6+ (Paso 2): Se utilizan constantes (const), variables de ámbito (let), plantillas de texto (`texto ${variable}`), funciones flecha (() => {}), desestructuración (const { id } = tarea) y el operador de propagación ([...this.tareas]).

Eventos y DOM (Paso 3): Se escucha el evento submit en el formulario, keyup para contar caracteres al escribir, mouseover en los botones y delegación de eventos click para marcar o eliminar tareas en la lista renderizada dinámicamente.

Asincronía (Paso 4): Se utiliza setTimeout para simular retardos de red al guardar tareas y para mostrar la notificación flotante tras un tiempo determinado.

Consumo de API & Storage (Paso 5): Se consulta la API externa pública de JSONPlaceholder usando fetch() con manejo de errores mediante try/catch, y la información se persiste en el navegador a través de localStorage

