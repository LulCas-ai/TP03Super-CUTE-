let contador = 1;

const intervalo = setInterval(() => {
    console.log(contador);
    contador++;

    if (contador > 10) {
        clearInterval(intervalo);
        setTimeout(() => {
            console.log("Fin del contador");
        }, 1000);
    }
}, 1000);
