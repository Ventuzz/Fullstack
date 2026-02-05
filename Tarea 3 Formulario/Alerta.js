
        const formulario = document.getElementById('formulario');

        formulario.addEventListener('submit', function(evento) {
            
            evento.preventDefault();

            alert("¡Formulario enviado exitosamente!");

            formulario.reset();
            
            console.log("Datos listos para procesar...");
        });