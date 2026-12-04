import React, { useMemo, useState } from 'react';
import { Button, Card, Form, Modal } from 'react-bootstrap';
import '../css/homePage.css';
import '../css/explorar.css';



// estas rutas son creadas por usuario que deciden al momento de
// generar una ruta si esa ruta es publica.
//O tambien por un usuario administrado que ah generado una ruta y considera que
// la puede dejar publica para los demas usuarios

interface RutaExplorar {
    id: string;
    titulo: string;
    descripcion: string;
    categoria: string;
    nivel: 'Principiante' | 'Intermedio' | 'Avanzado';
    duracionCategoria: 'Corto' | 'Medio' | 'Largo';
    duracionTexto: string;
    valoracion: number;
    numValoraciones: string;
    estudiantes: string;
    popularidad: number;
    recienteOrden: number;
}

const RUTAS_EXPLORAR_MOCK: RutaExplorar[] = [
    {
        id: '1',
        titulo: 'Arquitectura de Microservicios',
        descripcion: 'Aprende a diseñar sistemas escalables, desacoplados y resilientes con buenas prácticas.',
        categoria: 'Desarrollo Web',
        nivel: 'Avanzado',
        duracionCategoria: 'Largo',
        duracionTexto: '6 semanas',
        valoracion: 4.8,
        numValoraciones: '120 valoraciones',
        estudiantes: '1.5k estudiantes',
        popularidad: 98,
        recienteOrden: 10,
    },
    {
        id: '2',
        titulo: 'Fundamentos de Docker',
        descripcion: 'Guía práctica para contenerizar aplicaciones, crear imágenes eficientes y gestionar redes.',
        categoria: 'Desarrollo Web',
        nivel: 'Intermedio',
        duracionCategoria: 'Corto',
        duracionTexto: '2 semanas',
        valoracion: 4.8,
        numValoraciones: '120 valoraciones',
        estudiantes: '1.5k estudiantes',
        popularidad: 95,
        recienteOrden: 9,
    },
    {
        id: '3',
        titulo: 'React Avanzado con TypeScript',
        descripcion: 'Domina tipado estricto, hooks personalizados, rendimiento y arquitectura de frontend.',
        categoria: 'Desarrollo Web',
        nivel: 'Intermedio',
        duracionCategoria: 'Medio',
        duracionTexto: '4 semanas',
        valoracion: 4.9,
        numValoraciones: '210 valoraciones',
        estudiantes: '2.1k estudiantes',
        popularidad: 97,
        recienteOrden: 8,
    },
    {
        id: '4',
        titulo: 'Introducción al RAG',
        descripcion: 'Conceptos clave y herramientas de Retrieval-Augmented Generation con embeddings y vectores.',
        categoria: 'IA',
        nivel: 'Principiante',
        duracionCategoria: 'Corto',
        duracionTexto: '2 semanas',
        valoracion: 4.7,
        numValoraciones: '95 valoraciones',
        estudiantes: '1.2k estudiantes',
        popularidad: 92,
        recienteOrden: 11,
    },
    {
        id: '5',
        titulo: 'Python para Ciencia de Datos',
        descripcion: 'Análisis exploratorio, manipulación de datos y visualizaciones prácticas desde cero.',
        categoria: 'IA',
        nivel: 'Principiante',
        duracionCategoria: 'Medio',
        duracionTexto: '4 semanas',
        valoracion: 4.8,
        numValoraciones: '180 valoraciones',
        estudiantes: '2.4k estudiantes',
        popularidad: 96,
        recienteOrden: 7,
    },
    {
        id: '6',
        titulo: 'Gestión de Bases de Datos con Prisma',
        descripcion: 'Modelado relacional, migraciones seguras y consultas tipadas para backends modernos.',
        categoria: 'Bases de Datos',
        nivel: 'Intermedio',
        duracionCategoria: 'Corto',
        duracionTexto: '2 semanas',
        valoracion: 4.8,
        numValoraciones: '110 valoraciones',
        estudiantes: '1.3k estudiantes',
        popularidad: 89,
        recienteOrden: 6,
    },
];

export function ExplorarPage() {
    const [busqueda, setBusqueda] = useState('');
    const [categoria, setCategoria] = useState('Todas');
    const [nivel, setNivel] = useState('Todos');
    const [tiempo, setTiempo] = useState('Todos');
    const [ordenarPor, setOrdenarPor] = useState<'populares' | 'recientes' | 'valoradas'>('populares');

    const [guardadasIds, setGuardadasIds] = useState<string[]>([]);
    const [rutaSeleccionada, setRutaSeleccionada] = useState<RutaExplorar | null>(null);

    const rutasFiltradas = useMemo(() => {
        const texto = busqueda.trim().toLowerCase();

        const filtradas = RUTAS_EXPLORAR_MOCK.filter((ruta) => {
            const coincideTexto =
                !texto ||
                ruta.titulo.toLowerCase().includes(texto) ||
                ruta.descripcion.toLowerCase().includes(texto) ||
                ruta.categoria.toLowerCase().includes(texto);

            const coincideCategoria = categoria === 'Todas' || ruta.categoria === categoria;
            const coincideNivel = nivel === 'Todos' || ruta.nivel === nivel;
            const coincideTiempo = tiempo === 'Todos' || ruta.duracionCategoria === tiempo;

            return coincideTexto && coincideCategoria && coincideNivel && coincideTiempo;
        });

        return [...filtradas].sort((a, b) => {
            if (ordenarPor === 'recientes') return b.recienteOrden - a.recienteOrden;
            if (ordenarPor === 'valoradas') return b.valoracion - a.valoracion;
            return b.popularidad - a.popularidad;
        });
    }, [busqueda, categoria, nivel, tiempo, ordenarPor]);

    const toggleGuardarRuta = (id: string) => {
        setGuardadasIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    return (
        <div>
            {/* Título principal de la sección */}
            <h3 className="fw-bold mb-3 fs-4">Explorar Rutas de Aprendizaje</h3>

            {/* Barra de búsqueda y filtros */}
            <div className="explorar-filter-box mb-3">
                <div className="row g-3 align-items-end">
                    <div className="col-12 col-lg-4">
                        <Form.Control
                            type="text"
                            placeholder="🔍 Buscar por tema, tecnología..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            className="explorar-search-input border-0 py-2 px-3"
                        />
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <Form.Label className="small fw-semibold mb-1">Categoría</Form.Label>
                        <Form.Select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value)}
                            className="explorar-select py-2"
                        >
                            <option value="Todas">Todas</option>
                            <option value="Desarrollo Web">Desarrollo Web</option>
                            <option value="IA">IA</option>
                            <option value="Bases de Datos">Bases de Datos</option>
                        </Form.Select>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <Form.Label className="small fw-semibold mb-1">Nivel</Form.Label>
                        <Form.Select
                            value={nivel}
                            onChange={(e) => setNivel(e.target.value)}
                            className="explorar-select py-2"
                        >
                            <option value="Todos">Todos</option>
                            <option value="Principiante">Principiante</option>
                            <option value="Intermedio">Intermedio</option>
                            <option value="Avanzado">Avanzado</option>
                        </Form.Select>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <Form.Label className="small fw-semibold mb-1">Tiempo</Form.Label>
                        <Form.Select
                            value={tiempo}
                            onChange={(e) => setTiempo(e.target.value)}
                            className="explorar-select py-2"
                        >
                            <option value="Todos">Todos</option>
                            <option value="Corto">Corto</option>
                            <option value="Medio">Medio</option>
                            <option value="Largo">Largo</option>
                        </Form.Select>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <Form.Label className="small fw-semibold mb-1">Ordenar por</Form.Label>
                        <Form.Select
                            value={ordenarPor}
                            onChange={(e) =>
                                setOrdenarPor(e.target.value as 'populares' | 'recientes' | 'valoradas')
                            }
                            className="explorar-select py-2"
                        >
                            <option value="populares">Más Populares</option>
                            <option value="recientes">Más Recientes</option>
                            <option value="valoradas">Mejor Valoradas</option>
                        </Form.Select>
                    </div>
                </div>
            </div>

            {/* Chips de filtros activos */}
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
                {categoria !== 'Todas' && (
                    <span className="filter-chip">
                        {categoria}
                        <button
                            type="button"
                            className="filter-chip-btn"
                            onClick={() => setCategoria('Todas')}
                            aria-label="Quitar filtro de categoría"
                        >
                            ×
                        </button>
                    </span>
                )}

                {nivel !== 'Todos' && (
                    <span className="filter-chip">
                        {nivel}
                        <button
                            type="button"
                            className="filter-chip-btn"
                            onClick={() => setNivel('Todos')}
                            aria-label="Quitar filtro de nivel"
                        >
                            ×
                        </button>
                    </span>
                )}

                {tiempo !== 'Todos' && (
                    <span className="filter-chip">
                        {tiempo}
                        <button
                            type="button"
                            className="filter-chip-btn"
                            onClick={() => setTiempo('Todos')}
                            aria-label="Quitar filtro de tiempo"
                        >
                            ×
                        </button>
                    </span>
                )}

                {busqueda.trim() !== '' && (
                    <span className="filter-chip">
                        &ldquo;{busqueda.trim()}&rdquo;
                        <button
                            type="button"
                            className="filter-chip-btn"
                            onClick={() => setBusqueda('')}
                            aria-label="Limpiar búsqueda"
                        >
                            ×
                        </button>
                    </span>
                )}
            </div>

            {/* Grid de tarjetas de rutas */}
            {rutasFiltradas.length === 0 ? (
                <Card className="avanzia-card p-4 text-center">
                    <Card.Body>
                        <h6 className="fw-bold mb-1">No se encontraron rutas con esos filtros</h6>
                        <p className="text-muted small mb-3">
                            Prueba cambiando la búsqueda o limpiando alguno de los filtros activos.
                        </p>
                        <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => {
                                setBusqueda('');
                                setCategoria('Todas');
                                setNivel('Todos');
                                setTiempo('Todos');
                            }}
                        >
                            Restablecer filtros
                        </Button>
                    </Card.Body>
                </Card>
            ) : (
                <div className="row g-3">
                    {rutasFiltradas.map((ruta) => {
                        const estaGuardada = guardadasIds.includes(ruta.id);

                        return (
                            <div key={ruta.id} className="col-12 col-sm-6 col-xl-4">
                                <Card className="avanzia-card h-100 p-3">
                                    <Card.Body className="p-0 d-flex flex-column justify-content-between">
                                        <div>
                                            <h6 className="fw-bold mb-2 fs-6">{ruta.titulo}</h6>
                                            <p className="text-muted small mb-3" style={{ lineHeight: 1.45 }}>
                                                {ruta.descripcion}
                                            </p>

                                            <div className="d-flex flex-wrap gap-1 mb-3">
                                                <span className="ruta-tag-pill">{ruta.categoria}</span>
                                                <span className="ruta-nivel-pill">{ruta.nivel}</span>
                                                <span className="ruta-nivel-pill">{ruta.duracionTexto}</span>
                                            </div>
                                        </div>

                                        <div>
                                            <div className="d-flex flex-wrap justify-content-between align-items-center gap-1 text-muted small mb-3">
                                                <span>
                                                    ★ {ruta.valoracion.toFixed(1)} ({ruta.numValoraciones})
                                                </span>
                                                <span>👤 {ruta.estudiantes}</span>
                                            </div>

                                            <div className="d-flex gap-2">
                                                <Button
                                                    variant="outline-primary"
                                                    size="sm"
                                                    className="flex-fill fw-semibold rounded-2 py-2"
                                                    onClick={() => setRutaSeleccionada(ruta)}
                                                >
                                                    Ver Detalle
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    className="flex-fill btn-guardar-ruta"
                                                    onClick={() => toggleGuardarRuta(ruta.id)}
                                                >
                                                    {estaGuardada ? '✓ Guardada' : '+ Guardar Ruta'}
                                                </Button>
                                            </div>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Modal rápido para "Ver Detalle" */}
            <Modal
                show={Boolean(rutaSeleccionada)}
                onHide={() => setRutaSeleccionada(null)}
                centered
            >
                {rutaSeleccionada && (
                    <>
                        <Modal.Header closeButton>
                            <Modal.Title className="fw-bold fs-5">{rutaSeleccionada.titulo}</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <div className="d-flex flex-wrap gap-2 mb-3">
                                <span className="ruta-tag-pill">{rutaSeleccionada.categoria}</span>
                                <span className="ruta-nivel-pill">{rutaSeleccionada.nivel}</span>
                                <span className="ruta-nivel-pill">{rutaSeleccionada.duracionTexto}</span>
                            </div>
                            <p className="text-muted mb-3">{rutaSeleccionada.descripcion}</p>
                            <div className="small text-secondary">
                                ★ {rutaSeleccionada.valoracion.toFixed(1)} ({rutaSeleccionada.numValoraciones}) ·{' '}
                                {rutaSeleccionada.estudiantes}
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={() => setRutaSeleccionada(null)}>
                                Cerrar
                            </Button>
                            <Button
                                className="btn-guardar-ruta"
                                onClick={() => {
                                    toggleGuardarRuta(rutaSeleccionada.id);
                                    setRutaSeleccionada(null);
                                }}
                            >
                                {guardadasIds.includes(rutaSeleccionada.id) ? '✓ Guardada' : '+ Guardar Ruta'}
                            </Button>
                        </Modal.Footer>
                    </>
                )}
            </Modal>
        </div>
    );
}

export default ExplorarPage;