//Una aplicación móvil necesita gestionar los perfiles de sus usuarios. Se requiere crear un objeto anidado que contenga:
// Información personal (nombre, edad, email)
// Preferencias de la aplicación (idioma, notificaciones, tema)
// Estadísticas de uso (fechaRegistro, ultimoAcceso, numeroSesiones).

const perfil = {
    nombre: "Josué Alexander",
    edad: 20,
    email:"alexander295@gmail.com",

    preferencias: {
        idioma: "Español",
        notificaciones: true,
        tema:"oscuro",

    },
    
    estadisticas:{
        FechaRegistro: "2025-01-01",
        ultimoAcceso: "2025-02-01",
        numeroSesiones: 15
    },
}

console.log(perfil);

//Mostrar cada sección de información por separado.
console.log("Información Personal:");
console.log("Nombre:", perfil.nombre);
console.log("Edad:", perfil.edad);
console.log("Email:", perfil.email);

console.log("\nPreferencias de la Aplicación:");
console.log("Idioma:", perfil.preferencias.idioma);
console.log("Notificaciones:", perfil.preferencias.notificaciones);
console.log("Tema:", perfil.preferencias.tema);

console.log("\nEstadísticas de Uso:");
console.log("Fecha de Registro:", perfil.estadisticas.FechaRegistro);
console.log("Último Acceso:", perfil.estadisticas.ultimoAcceso);
console.log("Número de Sesiones:", perfil.estadisticas.numeroSesiones);

//Cambiar el idioma de "español" a "inglés"
perfil.preferencias.idioma = "Inglés";
console.log("idioma actualizado a:", perfil.preferencias.idioma);

//Actualizar la fecha de último acceso a la fecha actual.
perfil.estadisticas.ultimoAcceso = new Date().toISOString().split("T")[0];
console.log("Fecha de último acceso actualizada a:", perfil.estadisticas.ultimoAcceso);

//Eliminar una preferencia innecesaria.
delete perfil.preferencias.tema;
console.log("Preferencia 'tema' eliminada:", perfil.preferencias.tema);

//Extraer el email y el idioma en variables separadas.
const { email, idioma } = perfil.preferencias;
console.log("Email:", email);
console.log("Idioma:", idioma);

//Mostrar el perfil completo actualizado.
console.log("Perfil completo actualizado:", perfil);
