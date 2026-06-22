const dia_semama = prompt("que dia de la semana es hoy?:");
let tipo_vehiculo = "";
if (dia_semama === "domingo") {
console.log("hoy es domingo, estacionamiento gratuito! =) ")
document.write("hoy es domingo, estacionamiento gratuito! =) ")
}
else if (dia_semama === "lunes" || dia_semama === "martes" || dia_semama === "miercoles" || dia_semama === "jueves" || dia_semama === "viernes" || dia_semama === "sabado") {
    tipo_vehiculo = prompt("ingrese tipo de vehiculo: 1- auto, 2- autobus o 3- moto")

 if (tipo_vehiculo === "1" || tipo_vehiculo === "auto") {
        tipo_vehiculo = "1";
    } else if (tipo_vehiculo === "2" || tipo_vehiculo === "autobus") {
        tipo_vehiculo = "2";
    } else if (tipo_vehiculo === "3" || tipo_vehiculo === "moto") {
        tipo_vehiculo = "3";
    }
}

switch (tipo_vehiculo) {
    case "1":
        document.write("el costo del estacionamiento es de $10")
        break;
    case "2":
        document.write("el costo del estacionamiento es de $20")
        break;
    case "3":
        document.write("el costo del estacionamiento es de $5")
        break;
    default:        document.write("tipo de vehiculo no valido")
        break;
}