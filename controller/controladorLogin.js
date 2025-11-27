import { buscarUsuarios, guardarUsuario } from "../services/servicioUsuario.js";

let inputNombreUsuario = document.getElementById("nombre");
let inputContrasena = document.getElementById("contrasena");
let botonFormulario = document.getElementById("boton");
let inputFechaNacimiento = document.getElementById("fecha_nacimiento");

botonFormulario.addEventListener("click", (evento) => {
    evento.preventDefault();

    let datos = {
        nombre: inputNombreUsuario.value,
        contrasena: inputContrasena.value,
        fechaNacimiento: inputFechaNacimiento.value
    };

    guardarUsuario(datos)
        .then(function (respuesta) {
            if (respuesta) {
                Swal.fire({
                    title: "¡Usuario guardado!",
                    text: "El registro se realizó con éxito",
                    icon: "success",
                    confirmButtonText: "Aceptar"
                });
                inputNombreUsuario.value = "";
                inputContrasena.value = "";
                inputFechaNacimiento.value = "";
            } else {
                Swal.fire({
                    title: "Error",
                    text: "No se pudo guardar el usuario",
                    icon: "error",
                    confirmButtonText: "Intentar de nuevo"
                });
            }
        })
        .catch(error => {
            console.error("Error al guardar usuario:", error);
            Swal.fire({
                title: "Error",
                text: "Ocurrió un problema inesperado",
                icon: "error"
            });
        });
});
