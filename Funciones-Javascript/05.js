function buscarNombre(listaNombres, nombreBuscar){
    return listaNombres.includes(nombreBuscar);
}


//lista de nombres fijo
let listaNombres = ["Claudia", "Beto", "Ricardo", "Gladys"];

//Usuario puede ingresar nombre por teclado

let nombreBuscar = prompt("Ingrese el nombre a buscar : ");

//busquemos si esta o no

let estaONo = buscarNombre(listaNombres, nombreBuscar);

//informar a la pantalla

if (estaONo == true) {
  alert("El nombre esta en la lista");
} else {
  alert("El nombre no esta en la lista");
}
