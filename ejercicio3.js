//Una biblioteca maneja información de sus libros:
// Información (titulo, autor, genero)
// Disponibilidad (copias, prestados, ubicacion)
// Registro (fechaPublicacion, fechaIngreso, ultimaRevision)

const libros = {
    titulo: "El Principito",
    autor: "Antoine de Saint-Exupéry",
    genero:"Fantasia",

    disponibilidad: {
        copias:"1,500",
        prestados: 300,
        ubicacion: "Estante 5"
    },

    registro: {
        fechaPublicacion: "1943-04-06",
        fechaIngreso: "2020-01-15",
        ultimaRevision: "2021-06-10"
    },
}

console.log(libros);

//Mostrar la información del autor.
console.log("Autor:", libros.autor);

//Calcular cuántos ejemplares disponibles quedan (copias - prestados).
const copias = parseInt(libros.disponibilidad.copias.replace(/,/g, ""));
const prestados = libros.disponibilidad.prestados;
const disponibles = copias - prestados;

console.log("Ejemplares disponibles:", disponibles);

//Actualizar la ultimaRevision con la fecha actual.
libros.registro.ultimaRevision = new Date().toISOString().split("T")[0];
console.log("Última revisión actualizada:", libros.registro.ultimaRevision);

//Cambiar el género del libro.
libros.genero = "Aventura";
console.log("Género actualizado:", libros.genero);

//Extraer titulo y ubicacion en variables.
const { titulo, ubicacion } = libros;
console.log("Título:", titulo);
console.log("Ubicación:", ubicacion);

//Mostrar el objeto actualizado.
console.log("Objeto actualizado:", libros);
