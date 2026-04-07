
import { leerUsuarios, guardarUsuarios } from "./acciones";

const URL: string = "./data.json"

//retorna una lista de usuarios Usuario[]
const usuarios = leerUsuarios(URL);

//creando un nuevo usuario y agregandolo a la lista de usuarios
usuarios.push({
    id: 8,
    nombre: "Sebastian",
    edad: 20
})

guardarUsuarios(URL, usuarios)