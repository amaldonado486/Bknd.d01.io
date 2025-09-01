const fs = require('fs');

// Ruta al archivo JSON
const rutaArchivo = './citas.json';

// Función para registrar una nueva cita
const registrar = (nombre, edad, animal, color, enfermedad) => {
    const nuevaCita = {
        nombre,
        edad,
        animal,
        color,
        enfermedad
    };

    // Leer el archivo existente
    const citas = JSON.parse(fs.readFileSync(rutaArchivo, 'utf-8'));

    // Agregar la nueva cita
    citas.push(nuevaCita);

    // Guardar el nuevo arreglo en el archivo
    fs.writeFileSync(rutaArchivo, JSON.stringify(citas, null, 2));

    console.log("Cita registrada con éxito.");
};

// Función para leer las citas registradas
const leer = () => {
    const citas = JSON.parse(fs.readFileSync(rutaArchivo, 'utf-8'));

    console.log("Citas registradas:");
    citas.forEach((cita, index) => {
        console.log(`\nCita ${index + 1}`);
        console.log(`Nombre: ${cita.nombre}`);
        console.log(`Edad: ${cita.edad}`);
        console.log(`Animal: ${cita.animal}`);
        console.log(`Color: ${cita.color}`);
        console.log(`Enfermedad: ${cita.enfermedad}`);
    });
};

// Exportar funciones
module.exports = {registrar,leer};
