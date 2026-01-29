let frase = "Suscribete a code";

let fraseMayuscula = frase.toUpperCase();//mayuscula

let fraseMinuscula = frase.toLocaleLowerCase();//minuscula

console.log("palabra en mayuscula : " + fraseMayuscula)
console.log("palabra en minuscula : " + fraseMinuscula)

let frase1 = "suscribete"; 
let frase2 = "a todo code";

let mensajeFinal = frase1.concat(frase2)//concatenar frases

console.log("el mensaje final es : " + mensajeFinal)

let frase3 = "Suscribite a la pagina de Todocode";

let posicion = frase3.indexOf("pagina");// busca la palabra en el string y te arroja la posicion
if(posicion>=0){
console.log("La frase se encontro en la posicion : " + posicion)
}
else{
    console.log("no se encontro la palabra deseada")
}

let frase4 = "Suscribete a Todocode";

let bandera = frase4.includes("Todocode");//busca y responde un booleano si lo encuentra

if(bandera == true){

    console.log("La palabra se encontro")
}
else{
    console.log("La palabra no se encontro")
}
