async function obtenerPais(nombre) {
    try {
        let res = await fetch(`https://restcountries.com/v3.1/name/${nombre}?fields=name,capital,region,population`);

        const data = await res.json();

        let pais = data[0];

        console.log(`País: ${pais.name.common}`);
        console.log(`Capital: ${pais.capital[0]}`);
        console.log(`Región: ${pais.region}`);
        console.log(`Población: ${pais.population}`);

    } catch (error) {
        console.error("Error al obtener el país:", error);
    }
}

obtenerPais("Peru");


