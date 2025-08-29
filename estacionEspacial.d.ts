export declare abstract class VehiculoEspacial {
    private nombre;
    private capacidad;
    protected combustible: number;
    constructor(nombre: string, capacidad: number, combustible: number);
    getNombre(): string;
    setCapacidad(c: number): void;
    abstract despegar(): void;
    abstract aterrizar(): void;
}
export declare class NaveCarga extends VehiculoEspacial {
}
//# sourceMappingURL=estacionEspacial.d.ts.map