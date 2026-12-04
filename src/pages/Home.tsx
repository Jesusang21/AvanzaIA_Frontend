import React, { useState } from 'react';
import { Button, Card, Form, ProgressBar } from 'react-bootstrap';
import '../css/homePage.css';

interface RutaActiva {
    id: string;
    titulo: string;
    nivel: 'Principiante' | 'Intermedio' | 'Avanzado';
    duracionDiaria: string;
    generadaConIA: boolean;
    progreso: number;
    modulosRestantes: number;
    ultimaActividad: string;
}

interface RutaPublica {
    id: string;
    titulo: string;
    descripcion: string;
    etiqueta: string;
    tipoAccion: 'clonar' | 'detalle';
    icono: string;
}

const RUTAS_ACTIVAS_MOCK: RutaActiva[] = [
    {
        id: '1',
        titulo: 'Desarrollo Fullstack (Node & React)',
        nivel: 'Avanzado',
        duracionDiaria: '30 min',
        generadaConIA: true,
        progreso: 65,
        modulosRestantes: 20,
        ultimaActividad: 'Últimas actividades completadas',
    },
    {
        id: '2',
        titulo: 'Introducción a Bases de Datos (Prisma)',
        nivel: 'Intermedio',
        duracionDiaria: '30 min',
        generadaConIA: true,
        progreso: 30,
        modulosRestantes: 20,
        ultimaActividad: 'Últimas actividades completadas',
    },
];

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

    const handleGenerarRuta = (e: React.FormEvent) => {
        e.preventDefault();
        if (!objetivo.trim()) return;

        setGenerando(true);
        setTimeout(() => {
            setGenerando(false);
            alert(`Ruta solicitada: "${objetivo}" | Nivel: ${nivel} | Tiempo: ${tiempoDisponible}`);
        }, 800);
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
            </section>

            {/* Sección 2 y 3: Mis Rutas Activas + Explorar Rutas Públicas */}
            <section className="row g-4">
                {/* Columna izquierda: Mis Rutas Activas */}
                <div className="col-12 col-xl-7">
                    <h4 className="fw-semibold mb-1 fs-5">Mis Rutas Activas</h4>
                    <p className="section-subtitle small mb-3">Mi Progreso</p>

                    <div className="row g-3">
                        {RUTAS_ACTIVAS_MOCK.map((ruta) => (
                            <div key={ruta.id} className="col-12 col-md-6">
                                <Card className="avanzia-card h-100 p-3">
                                    <Card.Body className="p-0 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="d-flex flex-wrap align-items-center justify-content-between gap-1 mb-2">
                                                <div className="d-flex align-items-center gap-2">
                                                    <span className="badge-nivel">{ruta.nivel}</span>
                                                    <span className="text-muted small">🕒 {ruta.duracionDiaria}</span>
                                                </div>
                                                {ruta.generadaConIA && <span className="badge-ia">Generada IA</span>}
                                            </div>

                                            <h6 className="fw-bold mb-2">{ruta.titulo}</h6>

                                            <div className="d-flex justify-content-between small text-muted mb-1">
                                                <span>Progreso visual</span>
                                                <span className="fw-bold text-dark">{ruta.progreso}%</span>
                                            </div>
                                            <ProgressBar
                                                now={ruta.progreso}
                                                style={{ height: '7px' }}
                                                className="mb-3 rounded-pill"
                                            />

                                            <p className="small text-muted mb-1">
                                                {ruta.modulosRestantes} módulos restantes
                                            </p>
                                            <p className="small text-muted mb-3">{ruta.ultimaActividad}</p>
                                        </div>

                                        <Button className="btn-avanzia-primary w-100 py-2">
                                            Continuar
                                        </Button>
                                    </Card.Body>
                                </Card>
                            </div>
                        ))}
                    </div>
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