const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

export interface PasoRuta {
    id: number;
    ruta_id: number;
    orden: number;
    titulo: string;
    resumen: string;
    contenido_generado: boolean;
    contenido: string | null;
    completado: boolean;
}

export interface RutaAprendizaje {
    id: number;
    user_id: number | null;
    titulo: string;
    descripcion: string;
    objetivo: string;
    nivel: string;
    tiempo_disponible: string;
    pasos?: PasoRuta[];
}

export async function listarRutasAPI(): Promise<RutaAprendizaje[]> {
    const res = await fetch(`${BASE_URL}/rutas`);
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.detalle || data.error || "No se pudieron cargar las rutas");
    }
    return data.rutas || [];
}

export async function obtenerRutaPorIdAPI(rutaId: number): Promise<RutaAprendizaje> {
    const res = await fetch(`${BASE_URL}/rutas/${rutaId}`);
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.detalle || data.error || "No se pudo cargar el detalle de la ruta");
    }
    return data.ruta;
}

export async function generarRutaAPI(payload: {
    objetivo: string;
    nivel: "Principiante" | "Intermedio" | "Avanzado";
    tiempoDisponible: string;
}): Promise<RutaAprendizaje> {
    const res = await fetch(`${BASE_URL}/rutas/generar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.detalle || data.error || "No se pudo generar la ruta");
    }
    return data.ruta;
}

export async function generarContenidoPasoAPI(
    rutaId: number,
    pasoId: number
): Promise<{ paso: PasoRuta; desdeCache: boolean }> {
    console.log(rutaId)
    console.log(pasoId)
    const res = await fetch(`${BASE_URL}/rutas/${rutaId}/pasos/${pasoId}/contenido`, {
        method: "POST",
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.detalle || data.error || "No se pudo cargar el paso");
    }
    return data;
}