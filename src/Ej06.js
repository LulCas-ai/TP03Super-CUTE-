import fs from "node:fs";
import prod from "./Ej01.js";


const data = prod;


const headers = array.forEach(P => {
    P
});

const csv = [
  headers.join(","), data.map(row => headers.map(field => row[field]).join(","))
].join("\n");


fs.writeFileSync("data.csv", csv);

console.log("Archivo CSV creado!");