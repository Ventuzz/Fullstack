/**
 * La clase Tarea representa una tarea individual con sus propiedades y métodos. En este caso,
 * cada tarea tiene un id único, un nombre y un estado de completada o no.
 */
class Tarea {
    /**
     * @param {number} id - Identificador único (usualmente un timestamp).
     * @param {string} nombre - El nombre de la tarea.
     * @param {boolean} completada - Estado de la tarea (por defecto false).
     */
    constructor(id, nombre, completada = false) {
        this.id = id;
        this.nombre = nombre;
        this.completada = completada;
    }

/**
* Alterna el estado de la tarea entre completada y pendiente.
*/
    toggleEstado() {
        this.completada = !this.completada;
    }

/**
* Actualiza el nombre de la tarea, permitiendo su edición. 
*/
    editar(nuevoNombre) {
        this.nombre = nuevoNombre;
    }
}

/**
 * Gestiona el conjunto de tareas, la persistencia en LocalStorage y el renderizado en el DOM.
 */
class GestorDeTareas {
    constructor() {
        // Carga tareas guardadas del navegador o inicializa un array vacío si no hay nada.
        const datosGuardados = JSON.parse(localStorage.getItem('tareas')) || [];
        
        // Convierte los objetos planos del JSON a instancias reales de la clase Tarea.
        this.tareas = datosGuardados.map(t => new Tarea(t.id, t.nombre, t.completada));
        
        // Referencia al elemento <ul> en el HTML donde se mostrarán las tareas.
        this.ulElement = document.getElementById('task-list');
    }

/**
* Agrega una nueva tarea después de validar y confirmar con el usuario.
* @param {string} nombre - Texto ingresado por el usuario.
 */
    async agregarTarea(nombre) {
        // Validación: evita textos vacíos o puros espacios.
        if (nombre.trim() === "") {
            Swal.fire({
                icon: 'error',
                title: '¡Oops!',
                text: 'No puedes agregar una tarea vacía',
                confirmButtonColor: '#764ba2'
            });
            return;
        }

// Ventana de confirmación usando la librería SweetAlert2. Esto mejora la experiencia del usuario al hacerla más interactiva.
        const resultado = await Swal.fire({
            title: '¿Confirmar tarea?',
            text: `Vas a añadir: "${nombre}"`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#28a745',
            cancelButtonColor: '#dc3545',
            confirmButtonText: 'Sí, agregar',
            cancelButtonText: 'Cancelar'
        });

        if (resultado.isConfirmed) {
            const nuevaTarea = new Tarea(Date.now(), nombre);
            this.tareas.push(nuevaTarea);
            this.guardarYRenderizar();

// Notificación flotante de éxito.
            Swal.fire({
                icon: 'success',
                title: 'Tarea agregada',
                showConfirmButton: false,
                timer: 1500
            });
        }
    }

 /**
 * Elimina una tarea del array por su ID. Este método también pide confirmación al usuario antes de borrar para evitar eliminaciones accidentales.
 * @param {number} id 
 */
    async eliminarTarea(id) {
        const resultado = await Swal.fire({
            title: '¿Eliminar tarea?',
            text: "Esta acción no se puede deshacer",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc3545',
            confirmButtonText: 'Sí, borrar'
        });

        if (resultado.isConfirmed) {
            this.tareas = this.tareas.filter(t => t.id !== id);
            this.guardarYRenderizar();
        }
    }

/**
* Cambia el estado (completado/pendiente) de una tarea. Esto se hace al hacer clic en el texto de la tarea.
* @param {number} id 
*/
    cambiarEstado(id) {
        const tarea = this.tareas.find(t => t.id === id);
        if (tarea) {
            tarea.toggleEstado();
            this.guardarYRenderizar();
        }
    }

/**
* Abre un cuadro de diálogo para editar el nombre de una tarea existente.
* @param {number} id 
*/
    async editarTarea(id) {
        const tarea = this.tareas.find(t => t.id === id);

        const resultado = await Swal.fire({
            title: 'Editar tarea',
            text: "Modifica el nombre de tu tarea",
            icon: 'info',
            input: 'text',
            inputValue: tarea.nombre,
            showCancelButton: true,
            confirmButtonColor: '#764ba2',
            cancelButtonColor: '#6c757d',
            confirmButtonText: 'Guardar cambios',
            cancelButtonText: 'Cancelar',
            inputValidator: (value) => {
                if (!value || value.trim() === "") {
                    return '¡El nombre de la tarea no puede estar vacío!';
                }
            }
        });

        if (resultado.isConfirmed && resultado.value) {
            tarea.nombre = resultado.value;
            this.guardarYRenderizar();

            Swal.fire({
                icon: 'success',
                title: '¡Actualizado!',
                showConfirmButton: false,
                timer: 1500
            });
        }
    }

/**
* Persiste los datos en LocalStorage y actualiza la interfaz.
*/
    guardarYRenderizar() {
        localStorage.setItem('tareas', JSON.stringify(this.tareas));
        this.render();
    }

/**
* Dibuja la lista de tareas en el HTML. 
*/
    render() {
        // Limpiamos la lista actual para evitar duplicados.
        this.ulElement.innerHTML = '';
        
        // Si no hay tareas, mostrar mensaje informativo.
        if (this.tareas.length === 0) {
            this.ulElement.innerHTML = `
                <div style="text-align:center; padding: 20px; color: #888;">
                    <p>¡No hay tareas pendientes!</p>
                </div>`;
            return;
        }

        // Creamos cada elemento <li> de la lista.
        this.tareas.forEach(tarea => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span class="task-text ${tarea.completada ? 'completed' : ''}" 
                      onclick="gestor.cambiarEstado(${tarea.id})">
                    ${tarea.nombre}
                </span>
                <div class="actions">
                    <button class="edit-btn" onclick="gestor.editarTarea(${tarea.id})">✏️</button>
                    <button class="delete-btn" onclick="gestor.eliminarTarea(${tarea.id})">🗑️</button>
                </div>
            `;
            this.ulElement.appendChild(li);
        });
    }
}

/**
 * --- INICIALIZACIÓN DEL SCRIPT ---
 *  
*/ 

// Instanciamos el gestor principal.
const gestor = new GestorDeTareas();

// Capturamos los elementos del DOM.
const btnAgregar = document.getElementById('add-btn');
const inputTarea = document.getElementById('task-input');

// Renderizamos las tareas que pudieran existir en LocalStorage al cargar la página.
gestor.render();

/**
 * Listener para el botón de agregar tarea, que toma el valor del input y lo pasa al gestor.
 */
btnAgregar.addEventListener('click', () => {
    gestor.agregarTarea(inputTarea.value);
    inputTarea.value = ''; // Limpiar el campo de texto.
});

/**
 * Listener para permitir el uso de la tecla 'Enter' en el input para agregar tareas rápidamente.
 */
inputTarea.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btnAgregar.click();
    }
});