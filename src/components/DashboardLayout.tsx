import React, { useEffect, useState } from 'react';
import { Button, Offcanvas } from 'react-bootstrap';
import { Outlet, useLocation, useNavigate } from 'react-router';
import logoAvanzaIA from '../assets/logoAvanzaIA.png'; // Ajusta si tu extensión es .svg/.webp
import '../css/homePage.css';

export const DashboardLayout: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Tema oscuro/claro global persistente
    const [theme, setTheme] = useState<'dark' | 'light'>(() => {
        const savedTheme = localStorage.getItem('avanzia-theme');
        return savedTheme === 'light' ? 'light' : 'dark';
    });

    useEffect(() => {
        localStorage.setItem('avanzia-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    };

    const isDark = theme === 'dark';
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    // Datos del usuario logueado
    const storedUser = localStorage.getItem('user');
    const userName = storedUser ? storedUser || 'Usuario' : 'Usuario';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    };

    const goTo = (path: string) => {
        navigate(path);
        setShowMobileMenu(false);
    };

    // Título dinámico del header según la ruta actual
    const getPageTitle = () => {
        switch (location.pathname) {
            case '/homePage':
                return 'Dashboard';
            case '/explorarPage':
                return 'Explorar Rutas';
            case '/historyPage':
                return 'Historial';
            case '/admin':
                return 'Panel Admin';
            default:
                return 'AvanzIA';
        }
    };

    const renderSidebarContent = () => (
        <div className="d-flex flex-column h-100">
            {/* Logo */}
            <div
                className="d-flex align-items-center gap-2 mb-4 px-2"
                style={{ cursor: 'pointer' }}
                onClick={() => goTo('/homePage')}
            >
                <img
                    src={logoAvanzaIA}
                    alt="AvanzIA"
                    style={{ height: '50px', width: 'auto', objectFit: 'contain' }}
                />
                <span className={`fs-4 fw-bold ${isDark ? 'text-white' : 'text-dark'}`}>
                    Avanz<span style={{ color: '#4589ef' }}>IA</span>
                </span>
            </div>

            {/* Navegación principal */}
            <nav className="d-flex flex-column gap-2 mb-4">
                <button
                    type="button"
                    className={`sidebar-nav-btn ${location.pathname === '/homePage' ? 'active' : ''}`}
                    onClick={() => goTo('/homePage')}
                >
                    <span>⊞</span>
                    <span>Mis Rutas</span>
                </button>

                <button
                    type="button"
                    className={`sidebar-nav-btn ${location.pathname === '/explorarPage' ? 'active' : ''}`}
                    onClick={() => goTo('/explorarPage')}
                >
                    <span>🔍</span>
                    <span>Explorar</span>
                </button>

                <button
                    type="button"
                    className={`sidebar-nav-btn ${location.pathname === '/historyPage' ? 'active' : ''}`}
                    onClick={() => goTo('/historyPage')}
                >
                    <span>🕒</span>
                    <span>Historial</span>
                </button>
            </nav>

            {/* Sección Administradores */}
            <div className="mt-2 pt-3 border-top border-secondary border-opacity-25">
                <p className="text-secondary small fw-semibold px-2 mb-2">Administradores</p>
                <button
                    type="button"
                    className={`sidebar-nav-btn align-items-start ${location.pathname === '/admin' ? 'active' : ''}`}
                    onClick={() => goTo('/admin')}
                >
                    <span className="mt-1">⚙️</span>
                    <div>
                        <div className={`fw-semibold admin-title ${isDark ? 'text-white' : 'text-dark'}`}>
                            Panel Admin
                        </div>
                        <small
                            className="d-block text-secondary admin-subtitle"
                            style={{ fontSize: '0.75rem', lineHeight: 1.25 }}
                        >
                            Moderar rutas y gestionar categorías
                        </small>
                    </div>
                </button>
            </div>
        </div>
    );

    return (
        <div className={`avanzia-dashboard ${theme === 'light' ? 'theme-light' : ''}`}>
            {/* Sidebar fijo en escritorio */}
            <aside className="avanzia-sidebar d-none d-lg-block">
                {renderSidebarContent()}
            </aside>

            {/* Menú móvil */}
            <Offcanvas
                show={showMobileMenu}
                onHide={() => setShowMobileMenu(false)}
                className={isDark ? 'bg-dark text-white' : 'bg-white text-dark'}
                style={{ width: '260px' }}
            >
                <Offcanvas.Header closeButton closeVariant={isDark ? 'white' : undefined}>
                    <Offcanvas.Title>Menú</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>{renderSidebarContent()}</Offcanvas.Body>
            </Offcanvas>

            {/* Contenedor derecho: Header global + contenido de cada página */}
            <main className="avanzia-main">
                <header className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                    <div className="d-flex align-items-center gap-3">
                        <Button
                            variant={isDark ? 'outline-light' : 'outline-dark'}
                            size="sm"
                            className="d-lg-none"
                            onClick={() => setShowMobileMenu(true)}
                        >
                            ☰
                        </Button>
                        <h2 className="fw-bold mb-0 fs-3">{getPageTitle()}</h2>
                    </div>

                    <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3 ms-auto">
                        <Button
                            variant={isDark ? 'outline-light' : 'outline-dark'}
                            size="sm"
                            onClick={toggleTheme}
                            className="theme-toggle-btn"
                            title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
                        >
                            <span>{isDark ? '☀️' : '🌙'}</span>
                            <span className="d-none d-sm-inline">{isDark ? 'Claro' : 'Oscuro'}</span>
                        </Button>

                        <span className={`small fw-medium ${isDark ? 'text-light' : 'text-dark'}`}>
                            Hola, <strong>{userName}</strong>
                        </span>

                        <div
                            className="rounded-circle bg-primary d-flex align-items-center justify-content-center fw-bold text-white"
                            style={{ width: '36px', height: '36px', fontSize: '0.9rem' }}
                        >
                            {userName.charAt(0).toUpperCase()}
                        </div>

                        <Button
                            variant={isDark ? 'outline-light' : 'outline-secondary'}
                            size="sm"
                            className="rounded-3 px-3"
                            onClick={handleLogout}
                        >
                            Cerrar sesión
                        </Button>
                    </div>
                </header>

                {/* Aquí se renderiza Home, Explorar o cualquier página futura */}
                <Outlet />
            </main>
        </div>
    );
};