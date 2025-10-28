export async function guardarUsuario(data) {
    const url = "http://localhost:8080/usuarios";

    const peticion = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    };

    const respuesta = await fetch(url, peticion);
    return await respuesta.json();
}


export async function buscarUsuarios(url , ){

    let url ="http://localhost:8080/usuarios"
    {
    method:"Get"
    } 
    let respuesta = await fetch(url,peticion)
    return await respuesta.json()

}