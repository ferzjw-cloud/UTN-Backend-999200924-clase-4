import fs from "node:fs"

interface Usuario {
    id: number,
    nombre: string,
    edad: number
}

const leerUsuarios = (ruta: string): Usuario[] => {
    const data = fs.readFileSync(ruta, "utf-8")
    return JSON.parse(data)
}

const guardarUsuarios = (ruta: string, usuariosActualizados: Usuario[]) => {
    fs.writeFileSync(ruta, JSON.stringify(usuariosActualizados))
    return "Usuarios guardados correctamente"
}

export { leerUsuarios, guardarUsuarios }