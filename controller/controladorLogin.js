import { buscarUsuarios, guardarUsuario } from "../services/servicioUsuario.js"
let inputNombreUsuario = document.getElementById("nombre")
let inputContraseña = document.getElementById("contraseña")
let botonFormulario = document.getElementById("boton")

botonFormulario.addEventListener("click", (evento) => {
    event.preventDefault()
    let datos = {
        nombre: inputNombreUsuario.value,
        contraseña: inputContraseña.value
    }
    guardarUsuario(datos).then(function (respuesta) {
        if (respuesta) {

            Swal
        } else {

        }
    })

})