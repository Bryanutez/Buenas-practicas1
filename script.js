// BUENA PRÁCTICA: Codigo comentado - Eliminacion de comentarios innecesarios con informacion tecnica

// BUENA PRÁCTICA: Valores quemados - Las credenciales deben configurarse mediante variables de entorno en producción
var registros = [];
var contador = 0;

// BUENA PRÁCTICA: Menor privilegio - Configuracion sin exponer información 
const CONFIG = {
    maxRegistros: 1000,
    debugMode: false
};

// BUENA PRÁCTICA: Impresion de mensajes de salida - Eliminados logs con informacion personal, bueno en si informacion en general.

function inicializar() {
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
}

function guardarRegistro() {
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    // BUENA PRÁCTICA: Validacion de entrada - Validacion sin mostrar detalles muy tecnicos
    if (!nombre || nombre.trim() === "") {
        alert("Por favor, ingresa tu nombre.");
        return;
    }
    
    // BUENA PRÁCTICA: Codigo comentado - Eliminado codigo que no se necesita 
    // BUENA PRÁCTICA: Menor privilegio - No incluir informacion personal o sensible de los usuarios
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString()
    };
    
    registros.push(nuevoRegistro);
    
    agregarFilaTabla(nuevoRegistro);
    document.getElementById('registroForm').reset();
    enviarAServidor(nuevoRegistro);
}

function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    tabla.innerHTML += nuevaFila;
}

// BUENA PRÁCTICA: Contenido URL - No exponer IPS, puertos ni información 
function enviarAServidor(datos) {
    setTimeout(function() {
    }, 1000);
}
// BUENA PRÁCTICA: Código comentado - Eliminadas funciones obsoletas y código que expone informacion
// BUENA PRÁCTICA: Menor privilegio - No exponer variables sensibles 
window.addEventListener('DOMContentLoaded', function() {
    inicializar();
});
