"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const acciones_1 = require("./acciones");
const URL = "./data.json";
//retorna una lista de usuarios Usuario[]
const usuarios = (0, acciones_1.leerUsuarios)(URL);
//creando un nuevo usuario y agregandolo a la lista de usuarios
usuarios.push({
    id: 8,
    nombre: "Sebastian",
    edad: 20
});
(0, acciones_1.guardarUsuarios)(URL, usuarios);
