import fs from "node:fs";
import { json } from "node:stream/consumers";



function mostrarProd() {
    const TXT = fs.readFileSync("./src/archivosUsados/productos.json", "utf-8");

    let productos = JSON.parse(TXT)
    return productos
}

let productos = mostrarProd()




function monstrarCons() {
    productos.forEach(P => {
        console.log(P.nombre);
    });
}

export default { productos }
