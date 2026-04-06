import fs from "node:fs";
import prod from "./Ej01.js";





function agregarProducto(nombre, precio) {

    let productos = prod.productos;
    let txt = "["
    
    productos.forEach(P => {
        txt = txt + `{ "nombre": "${P.nombre}", "precio": "${P.precio}" },\n `
    });

    txt = txt + `{ "nombre": "${nombre}", "precio": "${precio}" }\n]`

    fs.writeFileSync("./src/archivosUsados/productos.json", txt)

    
}

agregarProducto("elian", "invaluable")