"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NaveCarga = exports.VehiculoEspacial = void 0;
class VehiculoEspacial {
    nombre;
    capacidad;
    combustible;
    constructor(nombre, capacidad, combustible) {
        this.nombre = nombre;
        this.capacidad = capacidad;
        this.combustible = combustible;
    }
    getNombre() {
        return this.nombre;
    }
    setCapacidad(c) {
        this.capacidad = c;
    }
}
exports.VehiculoEspacial = VehiculoEspacial;
class NaveCarga extends VehiculoEspacial {
}
exports.NaveCarga = NaveCarga;
//# sourceMappingURL=estacionEspacial.js.map