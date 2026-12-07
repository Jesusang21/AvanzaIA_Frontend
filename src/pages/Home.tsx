import React, { useEffect, useState } from 'react';
import { Alert, Badge, Button, Card, Form, ListGroup, ProgressBar, Spinner } from 'react-bootstrap';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import '../css/homePage.css';
import {
    listarRutasAPI,
    obtenerRutaPorIdAPI,
    generarRutaAPI,
    generarContenidoPasoAPI,
    type RutaAprendizaje,
    type PasoRuta,
} from '../api/rutas.api';

interface RutaPublica {
    id: string;
    titulo: string;
    descripcion: string;
    etiqueta: string;
    tipoAccion: 'clonar' | 'detalle';
    icono: string;
}

const RUTAS_PUBLICAS_MOCK: RutaPublica[] = [
    {
        id: 'p1',
        titulo: 'Git & GitHub para equipos',
        descripcion: 'Rutas creadas por otros usuarios.',
        etiqueta: 'Comunidad',
        tipoAccion: 'clonar',
        icono: '🐙',
    },
    {
        id: 'p2',
        titulo: 'Python básico',
        descripcion: 'Rutas creadas por otros usuarios.',
        etiqueta: 'Popular',
        tipoAccion: 'detalle',
        icono: '🐍',
    },
];

export const HomePage: React.FC = () => {
    // Estados del Generador de Rutas con IA
    const [objetivo, setObjetivo] = useState('');
    const [nivel, setNivel] = useState<'Principiante' | 'Intermedio' | 'Avanzado'>('Principiante');
    const [tiempoDisponible, setTiempoDisponible] = useState('30 min / día');
    const [generando, setGenerando] = useState(false);
    const [errorIA, setErrorIA] = useState<string | null>(null);

    // Rutas guardadas en Supabase ("Mis Rutas Activas")
    const [rutasGuardadas, setRutasGuardadas] = useState<RutaAprendizaje[]>([]);
    const [cargandoRutas, setCargandoRutas] = useState(true);

    // Estado de la ruta activa en el visor y lazy-load de pasos
    const [rutaGenerada, setRutaGenerada] = useState<RutaAprendizaje | null>(null);
    const [pasoActivo, setPasoActivo] = useState<PasoRuta | null>(null);
    const [cargandoPaso, setCargandoPaso] = useState(false);

    const cargarRutasGuardadas = async () => {
        setCargandoRutas(true);
        try {
            const lista = await listarRutasAPI();
            setRutasGuardadas(lista);
        } catch (err: any) {
            setErrorIA(err?.message || 'No se pudieron cargar tus rutas guardadas.');
        } finally {
            setCargandoRutas(false);
        }
    };

    useEffect(() => {
        cargarRutasGuardadas();
    }, []);

    const handleGenerarRuta = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!objetivo.trim()) return;

        setGenerando(true);
        setErrorIA(null);
        setPasoActivo(null);

        try {
            const nuevaRuta = await generarRutaAPI({
                objetivo: objetivo.trim(),
                nivel,
                tiempoDisponible,
            });
            setRutaGenerada(nuevaRuta);
            setRutasGuardadas((prev) => [nuevaRuta, ...prev]);
        } catch (err: any) {
            setErrorIA(err?.message || 'No se pudo generar la ruta.');
        } finally {
            setGenerando(false);
        }
    };

    const handleContinuarRuta = async (rutaId: number) => {
        setErrorIA(null);
        setPasoActivo(null);
        console.log(rutaId)
        try {
            const rutaCompleta = await obtenerRutaPorIdAPI(rutaId);
            setRutaGenerada(rutaCompleta);
        } catch (err: any) {
            setErrorIA(err?.message || 'No se pudo abrir la ruta seleccionada.');
        }
    };

    const handleSeleccionarPaso = async (paso: PasoRuta) => {
        if (!rutaGenerada) return;

        setErrorIA(null);
        setCargandoPaso(true);

        try {
            const { paso: pasoActualizado } = await generarContenidoPasoAPI(
                rutaGenerada.id,
                paso.id
            );
            setPasoActivo(pasoActualizado);

            setRutaGenerada((prev) =>
                prev
                    ? {
                        ...prev,
                        pasos: prev.pasos?.map((item) =>
                            item.id === pasoActualizado.id ? pasoActualizado : item
                        ),
                    }
                    : null
            );
        } catch (err: any) {
            setErrorIA(err?.message || 'No se pudo cargar el contenido del paso.');
        } finally {
            setCargandoPaso(false);
        }
    };

    return (
        <>
            {/* Sección 1: Generador de Rutas con IA */}
            <section className="mb-4">
                <h4 className="fw-semibold mb-3 fs-5">Generador de Rutas con IA</h4>

                <div className="row g-3">
                    {/* Tarjeta izquierda: Prompt */}
                    <div className="col-12 col-xl-8">
                        <Card className="avanzia-card h-100 p-3 p-md-4">
                            <Card.Body className="p-0 d-flex flex-column justify-content-between">
                                <div>
                                    <h3 className="fw-bold mb-1 fs-4">¿Qué quieres aprender hoy?</h3>
                                    <p className="text-muted small mb-3">
                                        Dinos tu objetivo y nuestro agente de IA creará una ruta de aprendizaje personalizada para ti
                                    </p>
                                </div>

                                <Form onSubmit={handleGenerarRuta}>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        value={objetivo}
                                        onChange={(e) => setObjetivo(e.target.value)}
                                        placeholder={'Ej. Aprender React y Node.js en 4 semanas...\nEj. Fundamentos de Docker desde cero...'}
                                        className="mb-3 border-0 rounded-3 p-3 avanzia-textarea"
                                        style={{ resize: 'none' }}
                                    />
                                    <div className="d-flex justify-content-end">
                                        <Button
                                            type="submit"
                                            disabled={generando}
                                            className="btn-avanzia-primary px-4 py-2"
                                        >
                                            {generando ? 'Generando...' : '✨ Generar Ruta con IA'}
                                        </Button>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </div>

                    {/* Tarjeta derecha: Configuración IA */}
                    <div className="col-12 col-xl-4">
                        <Card className="avanzia-card h-100 p-3 p-md-4">
                            <Card.Body className="p-0 d-flex flex-column justify-content-between">
                                <div>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <span className="fw-bold fs-6">Preferencias IA</span>
                                        <span className="badge-ia">● IA Activa</span>
                                    </div>

                                    <Form.Label className="fw-semibold small text-dark mb-2">Nivel</Form.Label>
                                    <div className="d-flex flex-column gap-2 mb-3">
                                        {(['Principiante', 'Intermedio', 'Avanzado'] as const).map((item) => (
                                            <Form.Check
                                                key={item}
                                                type="radio"
                                                id={`nivel-${item}`}
                                                name="nivelRuta"
                                                label={item}
                                                checked={nivel === item}
                                                onChange={() => setNivel(item)}
                                                className="small"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <Form.Label className="fw-semibold small text-dark mb-1">
                                        Tiempo disponible
                                    </Form.Label>
                                    <Form.Select
                                        size="sm"
                                        value={tiempoDisponible}
                                        onChange={(e) => setTiempoDisponible(e.target.value)}
                                        className="rounded-3 py-2"
                                    >
                                        <option value="15 min / día">🕒 15 min / día</option>
                                        <option value="30 min / día">🕒 30 min / día</option>
                                        <option value="1 hora / día">🕒 1 hora / día</option>
                                        <option value="2+ horas / día">🕒 2+ horas / día</option>
                                    </Form.Select>
                                </div>
                            </Card.Body>
                        </Card>
                    </div>
                </div>

                {errorIA && (
                    <Alert variant="danger" className="mt-3 mb-0">
                        {errorIA}
                    </Alert>
                )}

                {/* Visor de la Ruta Seleccionada / Generada + Lazy-Load de Pasos */}
                {rutaGenerada && (
                    <Card className="avanzia-card p-3 p-md-4 mt-3">
                        <Card.Body className="p-0">
                            <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                                <div>
                                    <span className="badge-ia mb-2 d-inline-block">Ruta con IA</span>
                                    <h4 className="fw-bold mb-1">{rutaGenerada.titulo}</h4>
                                    <p className="text-muted small mb-0">{rutaGenerada.descripcion}</p>
                                </div>
                                <div className="d-flex gap-2 align-items-center">
                                    <span className="badge-nivel">{rutaGenerada.nivel}</span>
                                    <span className="text-muted small">🕒 {rutaGenerada.tiempo_disponible}</span>
                                </div>
                            </div>

                            <div className="row g-3">
                                {/* Lista de pasos con scroll si hay muchos */}
                                <div className="col-12 col-lg-5">
                                    <h6 className="fw-semibold mb-2">Pasos de la ruta</h6>
                                    <div style={{ maxHeight: '480px', overflowY: 'auto' }}>
                                        <ListGroup>
                                            {rutaGenerada.pasos?.map((paso) => {
                                                const estaActivo = pasoActivo?.id === paso.id;
                                                return (
                                                    <ListGroup.Item
                                                        key={paso.id}
                                                        action
                                                        active={estaActivo}
                                                        onClick={() => handleSeleccionarPaso(paso)}
                                                        className="d-flex justify-content-between align-items-start gap-2"
                                                    >
                                                        <div>
                                                            <div className="fw-semibold small">
                                                                {paso.orden}. {paso.titulo}
                                                            </div>
                                                            <div
                                                                className={`small ${estaActivo ? 'text-light' : 'text-muted'
                                                                    }`}
                                                            >
                                                                {paso.resumen}
                                                            </div>
                                                        </div>
                                                        <Badge
                                                            bg={paso.contenido_generado ? 'success' : 'secondary'}
                                                        >
                                                            {paso.contenido_generado ? 'Listo' : 'Abrir'}
                                                        </Badge>
                                                    </ListGroup.Item>
                                                );
                                            })}
                                        </ListGroup>
                                    </div>
                                </div>

                                {/* Contenido detallado con Markdown y scroll */}
                                <div className="col-12 col-lg-7">
                                    <Card className="border bg-white" style={{ maxHeight: '520px', overflowY: 'auto' }}>
                                        <Card.Body className="p-4">
                                            {cargandoPaso ? (
                                                <div className="d-flex align-items-center gap-2 text-muted">
                                                    <Spinner animation="border" size="sm" />
                                                    <span>Generando lección detallada con IA...</span>
                                                </div>
                                            ) : pasoActivo ? (
                                                <>
                                                    <h5 className="fw-bold mb-3 pb-2 border-bottom">
                                                        {pasoActivo.orden}. {pasoActivo.titulo}
                                                    </h5>
                                                    <div style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>
                                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                            {pasoActivo.contenido || ''}
                                                        </ReactMarkdown>
                                                    </div>
                                                </>
                                            ) : (
                                                <p className="text-muted small mb-0">
                                                    Haz clic en cualquiera de los pasos de la izquierda para generar y ver su contenido.
                                                </p>
                                            )}
                                        </Card.Body>
                                    </Card>
                                </div>
                            </div>
                        </Card.Body>
                    </Card>
                )}
            </section>

            {/* Sección 2 y 3: Mis Rutas Activas (desde BD) + Explorar Rutas Públicas */}
            <section className="row g-4">
                {/* Columna izquierda: Mis Rutas Activas */}
                <div className="col-12 col-xl-7">
                    <h4 className="fw-semibold mb-1 fs-5">Mis Rutas Activas</h4>
                    <p className="section-subtitle small mb-3">Rutas guardadas en tu base de datos</p>

                    {cargandoRutas ? (
                        <div className="d-flex align-items-center gap-2 text-muted small">
                            <Spinner animation="border" size="sm" />
                            <span>Cargando rutas...</span>
                        </div>
                    ) : rutasGuardadas.length === 0 ? (
                        <p className="text-muted small">
                            Todavía no has creado ninguna ruta. ¡Genera la primera arriba!
                        </p>
                    ) : (
                        <div className="row g-3" style={{ maxHeight: '520px', overflowY: 'auto' }}>
                            {rutasGuardadas.map((ruta) => (
                                <div key={ruta.id} className="col-12 col-md-6">
                                    <Card className="avanzia-card h-100 p-3">
                                        <Card.Body className="p-0 d-flex flex-column justify-content-between">
                                            <div>
                                                <div className="d-flex flex-wrap align-items-center justify-content-between gap-1 mb-2">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <span className="badge-nivel">{ruta.nivel}</span>
                                                        <span className="text-muted small">🕒 {ruta.tiempo_disponible}</span>
                                                    </div>
                                                    <span className="badge-ia">Generada IA</span>
                                                </div>

                                                <h6 className="fw-bold mb-1">{ruta.titulo}</h6>
                                                <p className="small text-muted mb-3">{ruta.descripcion}</p>

                                                <ProgressBar
                                                    now={0}
                                                    style={{ height: '7px' }}
                                                    className="mb-3 rounded-pill"
                                                />
                                            </div>

                                            <Button
                                                onClick={() => handleContinuarRuta(ruta.id)}
                                                className="btn-avanzia-primary w-100 py-2"
                                            >
                                                Continuar
                                            </Button>
                                        </Card.Body>
                                    </Card>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Columna derecha: Explorar Rutas Públicas */}
                <div className="col-12 col-xl-5">
                    <h4 className="fw-semibold mb-1 fs-5">Explorar Rutas Públicas de la Comunidad</h4>
                    <p className="section-subtitle small mb-3">Inspiración / Rutas Populares</p>

                    <div className="row g-3">
                        {RUTAS_PUBLICAS_MOCK.map((ruta) => (
                            <div key={ruta.id} className="col-12 col-sm-6">
                                <Card className="avanzia-card h-100 p-3">
                                    <Card.Body className="p-0 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <span className="fs-4">{ruta.icono}</span>
                                                <span className="badge-ia">{ruta.etiqueta}</span>
                                            </div>

                                            <h6 className="fw-bold mb-1">{ruta.titulo}</h6>
                                            <p className="text-muted small mb-3">{ruta.descripcion}</p>
                                        </div>

                                        {ruta.tipoAccion === 'clonar' ? (
                                            <Button className="btn-avanzia-primary w-100 py-2">
                                                Clonar
                                            </Button>
                                        ) : (
                                            <Button variant="outline-primary" className="w-100 py-2 fw-semibold rounded-3">
                                                Ver Detalle
                                            </Button>
                                        )}
                                    </Card.Body>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default HomePage;