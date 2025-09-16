const estudiante ={
nombre: "eli",
apellido: "perez",
edad: "18",
direccion:{
    pais:"El Salvador",
    calle:"La Presita",
    numCasa:223
}
}

//Acceso al objeto
console.log(estudiante);
console.log(estudiante.direccion);
console.log(estudiante['direccion']);

//Agregamos nueva propiedad al objeto
estudiante.colorOjos="Azules";
console.log(estudiante);

//Agregando propiedad al objeto anidado
estudiante.direccion.Postal=503;
console.log(estudiante['direccion']);

//Modificamos propiedad
estudiante.direccion.numCasa=225;
console.log(estudiante.direccion);

//Eliminar propiedades del objeto anidado
delete estudiante.direccion.numCasa
console.log(estudiante.direccion)