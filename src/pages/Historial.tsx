import React, { useMemo, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import '../css/homePage.css';
import '../css/historial.css';

type TipoActividad = 'Completado' | 'Generado' | 'Iniciado';
type RangoFecha = 'Todos' | 'Hoy' | 'Ayer' | 'Anteriores';
type EstadoItem = 'completado' | 'aprobado' | 'certificado' | 'progreso' | 'neutro';

interface RegistroHistorial {
    id: string;
    fechaEtiqueta: string;
    rangoFecha: Exclude<RangoFecha, 'Todos'>;
    tipo: TipoActividad;
    accionTexto: string;
    tituloActividad: string;
    ruta: string;
    estado: EstadoItem;
    puntaje?: string;
    tiempoCompletado?: string;
}

const HISTORIAL_MOCK: RegistroHistorial[] = [
    {
        id: 'h1',
        fechaEtiqueta: 'Hoy, 10:30 AM',
        rangoFecha: 'Hoy',
        tipo: 'Completado',
        accionTexto: 'Leer documentación de',
        tituloActividad: 'React Hooks',
        ruta: 'React Avanzado con TypeScript',
        estado: 'completado',
    },
    {
        id: 'h2',
        fechaEtiqueta: 'Hoy, 9:15 AM',
        rangoFecha: 'Hoy',
        tipo: 'Completado',
        accionTexto: 'Quiz de Módulo 3:',
        tituloActividad: 'Contenedores',
        ruta: 'Fundamentos de Docker',
        estado: 'aprobado',
        puntaje: '90%',
    },
    {
        id: 'h3',
        fechaEtiqueta: 'Ayer, 5:00 PM',
        rangoFecha: 'Ayer',
        tipo: 'Completado',
        accionTexto: 'Ruta finalizada:',
        tituloActividad: 'Introducción al RAG',
        ruta: 'Introducción al RAG',
        estado: 'certificado',
        tiempoCompletado: 'Tiempo total: 2 semanas',
    },
    {
        id: 'h4',
        fechaEtiqueta: 'Ayer, 2:30 PM',
        rangoFecha: 'Ayer',
        tipo: 'Iniciado',
        accionTexto: 'Iniciado:',
        tituloActividad: 'Instalación y configuración de entorno',
        ruta: 'Desarrollo Fullstack (Node & React)',
        estado: 'progreso',
    },
    {
        id: 'h5',
        fechaEtiqueta: '26 Oct, 2024',
        rangoFecha: 'Anteriores',
        tipo: 'Generado',
        accionTexto: 'Ruta generada con IA:',
        tituloActividad: 'Arquitectura de Microservicios',
        ruta: 'Agente IA AvanzIA',
        estado: 'neutro',
    },
    {
        id: 'h6',
        fechaEtiqueta: '25 Oct, 2024',
        rangoFecha: 'Anteriores',
        tipo: 'Generado',
        accionTexto: 'Ruta clonada de la comunidad:',
        tituloActividad: 'Git & GitHub para equipos',
        ruta: 'Comunidad AvanzIA',
        estado: 'neutro',
    },
    {
        id: 'h7',
        fechaEtiqueta: '20 Oct, 2024',
        rangoFecha: 'Anteriores',
        tipo: 'Completado',
        accionTexto: 'Completado:',
        tituloActividad: 'Fundamentos de Python',
        ruta: 'Python para Ciencia de Datos',
        estado: 'completado',
    },
];

export function HistoryPage() {
    const [rangoFecha, setRangoFecha] = useState<RangoFecha>('Todos');
    const [tiposActivos, setTiposActivos] = useState<TipoActividad[]>([
        'Completado',
        'Generado',
        'Iniciado',
    ]);
    const [rutaFiltro, setRutaFiltro] = useState<string>('Todas');
    const [busqueda, setBusqueda] = useState<string>('');

    const rutasDisponibles = useMemo(() => {
        const unicas = Array.from(new Set(HISTORIAL_MOCK.map((item) => item.ruta)));
        return ['Todas', ...unicas];
    }, []);

    const toggleTipo = (tipo: TipoActividad) => {
        setTiposActivos((prev) =>
            prev.includes(tipo) ? prev.filter((item) => item !== tipo) : [...prev, tipo]
        );
    };

    const registrosFiltrados = useMemo(() => {
        const query = busqueda.trim().toLowerCase();

        return HISTORIAL_MOCK.filter((item) => {
            const coincideFecha = rangoFecha === 'Todos' || item.rangoFecha === rangoFecha;
            const coincideTipo = tiposActivos.length === 0 || tiposActivos.includes(item.tipo);
            const coincideRuta = rutaFiltro === 'Todas' || item.ruta === rutaFiltro;
            const coincideTexto =
                !query ||
                item.tituloActividad.toLowerCase().includes(query) ||
                item.accionTexto.toLowerCase().includes(query) ||
                item.ruta.toLowerCase().includes(query);

            return coincideFecha && coincideTipo && coincideRuta && coincideTexto;
        });
    }, [rangoFecha, tiposActivos, rutaFiltro, busqueda]);

    const getDotClass = (estado: EstadoItem) => {
        if (estado === 'completado' || estado === 'aprobado' || estado === 'certificado') {
            return 'dot-success';
        }
        if (estado === 'progreso') {
            return 'dot-progress';
        }
        return 'dot-neutral';
    };

    const handleDescargarCertificado = (titulo: string) => {
        alert(`Certificado listo para descargar: ${titulo}`);
    };

    return (
        <div>
            {/* Encabezado */}
            <div className="mb-3">
                <h3 className="fw-bold mb-1 fs-4">Historial de Aprendizaje</h3>
                <p className="section-subtitle small mb-0">
                    Registro cronológico de tus actividades y rutas completadas
                </p>
            </div>

            {/* Barra de filtros y búsqueda */}
            <div className="historial-filters-card mb-4">
                <div className="row g-3 align-items-center">
                    {/* Fecha */}
                    <div className="col-12 col-sm-6 col-xl-2">
                        <Form.Label className="small fw-semibold mb-1 d-block">Fecha</Form.Label>
                        <Form.Select
                            size="sm"
                            value={rangoFecha}
                            onChange={(e) => setRangoFecha(e.target.value as RangoFecha)}
                            className="rounded-3 py-1"
                        >
                            <option value="Todos">Fecha</option>
                            <option value="Hoy">Hoy</option>
                            <option value="Ayer">Ayer</option>
                            <option value="Anteriores">Anteriores</option>
                        </Form.Select>
                    </div>

                    {/* Tipo de Actividad */}
                    <div className="col-12 col-sm-6 col-xl-4">
                        <Form.Label className="small fw-semibold mb-1 d-block">Tipo de Actividad</Form.Label>
                        <div className="d-flex flex-wrap gap-2">
                            {(['Completado', 'Generado', 'Iniciado'] as TipoActividad[]).map((tipo) => {
                                const activo = tiposActivos.includes(tipo);
                                return (
                                    <button
                                        key={tipo}
                                        type="button"
                                        onClick={() => toggleTipo(tipo)}
                                        className={`historial-pill-btn ${activo ? 'active' : ''}`}
                                    >
                                        {tipo}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Ruta */}
                    <div className="col-12 col-sm-6 col-xl-3">
                        <Form.Label className="small fw-semibold mb-1 d-block">Ruta</Form.Label>
                        <Form.Select
                            size="sm"
                            value={rutaFiltro}
                            onChange={(e) => setRutaFiltro(e.target.value)}
                            className="rounded-3 py-1"
                        >
                            {rutasDisponibles.map((ruta) => (
                                <option key={ruta} value={ruta}>
                                    {ruta}
                                </option>
                            ))}
                        </Form.Select>
                    </div>

                    {/* Buscar en historial */}
                    <div className="col-12 col-sm-6 col-xl-3">
                        <Form.Label className="small fw-semibold mb-1 d-none d-xl-block">&nbsp;</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="🔍 Buscar en historial..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            className="historial-search-input border-0 px-3 py-1"
                        />
                    </div>
                </div>
            </div>

            {/* Línea de tiempo */}
            {registrosFiltrados.length === 0 ? (
                <div className="historial-filters-card text-center py-4">
                    <p className="fw-semibold mb-1">No hay registros en el historial con esos filtros</p>
                    <p className="text-muted small mb-3">
                        Ajusta los filtros o limpia la búsqueda para ver más actividad.
                    </p>
                    <Button
                        size="sm"
                        variant="outline-primary"
                        onClick={() => {
                            setRangoFecha('Todos');
                            setTiposActivos(['Completado', 'Generado', 'Iniciado']);
                            setRutaFiltro('Todas');
                            setBusqueda('');
                        }}
                    >
                        Restablecer filtros
                    </Button>
                </div>
            ) : (
                <div className="mt-2">
                    {registrosFiltrados.map((item) => (
                        <div key={item.id} className="timeline-row">
                            {/* Fecha / Hora */}
                            <div className="timeline-time-col">
                                <span className="timeline-time-badge">{item.fechaEtiqueta}</span>
                            </div>

                            {/* Línea vertical y punto */}
                            <div className="timeline-axis" aria-hidden="true">
                                <span className={`timeline-dot ${getDotClass(item.estado)}`} />
                            </div>

                            {/* Tarjeta del evento */}
                            <div className="timeline-item-card">
                                <div>
                                    <div className="fw-semibold" style={{ fontSize: '0.92rem' }}>
                                        <span>{item.accionTexto} </span>
                                        <span className="fw-bold">{item.tituloActividad}</span>
                                    </div>
                                    <div className="text-muted small">{item.ruta}</div>
                                </div>

                                {/* Estado o acción a la derecha */}
                                <div className="d-flex flex-wrap align-items-center gap-2 ms-auto">
                                    {item.estado === 'completado' && (
                                        <span className="status-completado">✓ Completado</span>
                                    )}

                                    {item.estado === 'aprobado' && (
                                        <div className="d-flex align-items-center gap-2">
                                            {item.puntaje && <span className="fw-bold small">{item.puntaje}</span>}
                                            <span className="status-aprobado">✓ Aprobado</span>
                                        </div>
                                    )}

                                    {item.estado === 'certificado' && (
                                        <div className="text-end">
                                            {item.tiempoCompletado && (
                                                <div className="text-muted small mb-1">{item.tiempoCompletado}</div>
                                            )}
                                            <Button
                                                size="sm"
                                                variant="outline-secondary"
                                                className="py-1 px-2 rounded-2"
                                                style={{ fontSize: '0.78rem' }}
                                                onClick={() => handleDescargarCertificado(item.tituloActividad)}
                                            >
                                                📄 Descargar Certificado
                                            </Button>
                                        </div>
                                    )}

                                    {item.estado === 'progreso' && (
                                        <span className="status-progreso">↻ En Progreso</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default HistoryPage;