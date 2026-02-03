const laImagen= document.getElementById("imagen");
const elBoton= document.getElementById("boton");

const imagen1= "/Actividad 1/elegante.jpeg";
const imagen2= "/Actividad 1/elegato.jpg";

let estado= true;

elBoton.addEventListener("click", ()=>{
    if(estado){
        laImagen.src= imagen2;
        estado= false;
    } else {
        laImagen.src= imagen1;
        estado= true;
    }
});