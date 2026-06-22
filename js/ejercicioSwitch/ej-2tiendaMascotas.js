
let esMiembro = prompt("¿Es miembro? (si/no)")
let tipo_mascota = ""

if (esMiembro === "si") {
    tipo_mascota = prompt("Ingrese el tipo de mascota:perro, gato, ave:")
    switch (tipo_mascota) {
        case "perro":
            document.write("El descuento para perros es del 15%")
            break;
        case "gato":
            document.write("El descuento para gatos es del 10%")
            break;
        case "ave":
            document.write("El descuento para aves es del 5%")
            break;
        default:
            document.write("Tipo de mascota no válido")
    }
    
} else if (esMiembro === "no") { document.write("No tiene descuento") }