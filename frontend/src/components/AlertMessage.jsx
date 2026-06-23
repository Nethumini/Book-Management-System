const AlertMessage = ({ message, type = 'info', onClose }) => {
    if (!message) return null;

    // Map bootstrap types to custom accents and icons
    const config = {
        success: { border: '#10b981', bg: '#f0fdf4', color: '#15803d', icon: '' },
        danger: { border: '#ef4444', bg: '#fef2f2', color: '#b91c1c', icon: '🚨' },
        warning: { border: '#f59e0b', bg: '#fffbeb', color: '#b45309', icon: '' },
        info: { border: '#3b82f6', bg: '#eff6ff', color: '#1d4ed8', icon: 'ℹ️' }
    };

    const current = config[type] || config.info;

    return (
        <div
            className="alert border-0 fade show d-flex align-items-center justify-content-between p-3 mb-4"
            role="alert"
            style={{
                backgroundColor: current.bg,
                borderLeft: `5px solid ${current.border}`,
                color: current.color,
                borderRadius: '12px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                fontWeight: '500'
            }}
        >
            <div className="d-flex align-items-center gap-2">
                <span className="fs-5">{current.icon}</span>
                <span>{message}</span>
            </div>
            <button
                type="button"
                className="btn-close ms-auto shadow-none"
                onClick={onClose}
                aria-label="Close"
                style={{ filter: 'grayscale(1) invert(0.2)' }}
            />
        </div>
    );
};

export default AlertMessage;