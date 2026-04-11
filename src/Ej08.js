function analizarTexto(texto) {
    const vocales = texto.match(/[aeiou]/g) || [];
    const consonantes = texto.match(/[bcdfghjklmnñpqrstvwxyz]/g) || [];
    const palabras = texto.trim().split(/\s+/);

    return {
        caracteres: texto.length,
        palabras: palabras.length,
        vocales: vocales.length,
        consonantes: consonantes.length
    };
}

console.log(analizarTexto("Hola mundo"));
