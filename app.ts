
import fs, { writeFileSync } from "node:fs";
import { json } from "node:stream/consumers";

interface Usuario {
    id: number,
    nombre: string,
    edad: number
}

const URL: string = "./data.json";

//retorna una lista de usuarios Usuario[]
const leerUsuarios = (ruta: string): Usuario[] => {
    const data = fs.readFileSync(ruta, "utf-8")
    return JSON.parse(data)
}

const usuarios = leerUsuarios(URL);

console.log(usuarios);

const guardarUsuarios = (ruta: string, usuariosActualizados: Usuario[]) => {
    fs.writeFileSync(ruta, JSON.stringify(usuariosActualizados, null, 2), "utf-8")
}


//leer (URL)