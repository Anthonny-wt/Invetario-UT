export interface Equipo {
    id: number;
    codigo_patrimonial: string;
    nombre_equipo: string;
    direccion_ip: string;
    nombre_usuario: string;
    sede: string;
    sistema_operativo: string;
    equipo: string; // Type like 'Desktop', 'Laptop', etc.
    modelo: string;
    marca: string;
    svg_path?: string;
}
