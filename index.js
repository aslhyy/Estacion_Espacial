"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const estacionEspacial_1 = require("./src/estacionEspacial");
const prompt = (0, prompt_sync_1.default)();
let salir = false;
while (!salir) {
    console.log("\n=== 🚀 Simulador de Estación Espacial ===");
    console.log("1. Crear Nave de Carga");
    console.log("2. Crear Nave Tripulada");
    console.log("3. Salir");
    const opcion = prompt("Selecciona una opción: ");
    switch (opcion) {
        case "1":
            const carga = new estacionEspacial_1.NaveCarga("CargoX", 100, 80, 20);
            carga.despegar();
            carga.aterrizar();
            break;
        case "2":
            const tripulada = new estacionEspacial_1.NaveTripulada("Orion", 50, 60, 6);
            tripulada.despegar();
            tripulada.aterrizar();
            break;
        case "3":
            console.log("👋 Saliendo del simulador...");
            salir = true;
            break;
        default:
            console.log("❌ Opción no válida, intenta de nuevo.");
    }
}