var miPerro = {
    nombre: "Chanchito Feliz",
    edad: 3,
    raza: "Beagle",
    ladrar: function() {
        console.log("Woof! Woof!");
    }
}

miPerro.nombre = "Jason";
miPerro.peso = 12;
console.log("El peso de mi perro es: " + miPerro.peso + " kg");
console.log("El nombre de mi perro es: " + miPerro.nombre);
console.log("La edad de mi perro es: " + miPerro.edad + " años");
miPerro.ladrar();

console.log(miPerro);