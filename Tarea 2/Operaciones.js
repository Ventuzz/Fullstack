
        const pantalla = document.getElementById('pantalla');

        function agregar(valor) {
            pantalla.value += valor; 
        }

        function borrarTodo() {
            pantalla.value = '';
        }

        function borrarUno() {
            pantalla.value = pantalla.value.slice(0, -1);
        }

        function calcular() {
            try {
                pantalla.value = eval(pantalla.value).toFixed(2);
            } catch (error) {
                pantalla.value = 'Error';
                setTimeout(() => borrarTodo(), 1500);
            }
        }
