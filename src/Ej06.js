import fs from "node:fs";

function generarCSV() {
    const TXT = fs.readFileSync("./src/archivosUsados/productos.json", "utf-8");

    let productos = JSON.parse(TXT);

    let csv = "nombre,precio\n";

    productos.forEach(P => {
        csv = csv + `${P.nombre},${P.precio}\n`;
    });

    fs.writeFileSync("./src/archivosUsados/productos.csv", csv);

    console.log("Archivo productos.csv generado correctamente");
}

generarCSV();
