export async function guardarUsuario(data) {
    const url = "http://localhost:8080/usuarios";

    let peticion = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    };

    const respuesta = await fetch(url, peticion);
    return await respuesta.json();
}


export async function buscarUsuarios() {

    const url = "http://localhost:8080/usuarios";

    const peticion = {
        method: "GET"
    }

    const respuesta = await fetch(url, peticion);
    return await respuesta.json();
}
