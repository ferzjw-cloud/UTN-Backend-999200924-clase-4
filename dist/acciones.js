"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.guardarUsuarios = exports.leerUsuarios = void 0;
const node_fs_1 = __importDefault(require("node:fs"));
const leerUsuarios = (ruta) => {
    const data = node_fs_1.default.readFileSync(ruta, "utf-8");
    return JSON.parse(data);
};
exports.leerUsuarios = leerUsuarios;
const guardarUsuarios = (ruta, usuariosActualizados) => {
    node_fs_1.default.writeFileSync(ruta, JSON.stringify(usuariosActualizados));
    return "Usuarios guardados correctamente";
};
exports.guardarUsuarios = guardarUsuarios;
