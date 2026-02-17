//Objetos literales en Typescript

const estudiantes = {
    matricula: 'A00832',
    nombre: 'Yo',
    edad: 40,
    direccion: {
        ciudad: 'Monterrey',
        cp: 64000
    }
};

//console.table(estudiantes);
console.log(estudiantes);

const estudiante2 = {...estudiantes};
estudiante2.nombre = 'Tu';

console.log(estudiante2);
