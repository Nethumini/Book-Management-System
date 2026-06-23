const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{
            background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(10px)'
        }}>
            <div className="container py-1">
                <div className="d-flex align-items-center gap-2">
                    <span className="fs-3" style={{ filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))' }}>
                        📚
                    </span>
                    <span className="navbar-brand fs-4 fw-bold tracking-tight mb-0" style={{
                        background: 'linear-gradient(to right, #ffffff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Book Management System
                    </span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;