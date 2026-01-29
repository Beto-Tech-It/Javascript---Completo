// var fecha = new Date();

// alert("la fecha de hoy es : " + fecha);


var fecha = new Date(1989, 3, 11)

//alert("la fecha de hoy es :  " + fecha);

// var fecha = new Date("04/11/1989")

// alert("la fecha de hoy es :" + fecha );

var dia = fecha.getDate();
var mes = fecha.getMonth();
var anio = fecha.getFullYear();

alert("dia : " + dia + " mes: " + (mes+1) + " año : "  + anio);
