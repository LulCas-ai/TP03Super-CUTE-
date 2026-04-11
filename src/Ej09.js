function validarPassword(password) {
    const tieneMinimo8 = password.length >= 8;
    const tieneNumero = /[0-9]/.test(password);
    const tieneMayuscula = /[A-Z]/.test(password);

    if (tieneMinimo8 && tieneNumero && tieneMayuscula) {
        console.log("Password válida");
    } else {
        console.log("Password inválida");
    }
}

validarPassword("Hola1234");
validarPassword("hola123");
