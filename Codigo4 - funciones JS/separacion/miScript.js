
  function calcularLitros() {
    let km = document.getElementById("kilometros").value;
    var nuevoTextoResultado = document.getElementById("nuevoTextoResultado");

    var cantKm = Number(km);
    var cantLitros = cantKm / 8.8;

    nuevoTextoResultado.textContent =
      "Necesitarás aproximadamente " + cantLitros.toFixed(3) + " litros"; // limita la cantidad de decimales
  }
