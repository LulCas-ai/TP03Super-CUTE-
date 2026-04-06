async function obtenerPais(nombre) {
    fetch(`https://restcountries.com/v3.1/name/${pais}?fields=name,capital,region,population`)
        .then(res => res.json())
        .then(data => {
            console.log(data);
        });
}

