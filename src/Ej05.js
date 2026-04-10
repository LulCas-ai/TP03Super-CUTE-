import prod from "./Ej01.js";

function buscarProducto(nombreProducto){

    let productos = prod.productos;

    let prodElegido = productos.find(p => p.nombre === nombreProducto)

    if(prodElegido != null){
        console.log("Producto encontrado")
        console.log(`Nombre:${prodElegido.nombre} / Precio: ${prodElegido.precio}`)
    }else{
        console.log("Producto no encontrado")
    }

}

buscarProducto("frencakel")