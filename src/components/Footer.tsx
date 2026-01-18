export default function Footer() {
    return (
        <footer style={{
            background: 'rgba(10, 25, 49, 0.95)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '24px 0',
            marginTop: '80px',
            textAlign: 'center'
        }}>
            <div className="container">
                <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    marginBottom: '8px'
                }}>
                    Created by <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Ruhan T</span>
                </p>
                <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                }}>
                    Team
                    <span style={{
                        background: 'linear-gradient(135deg, var(--primary) 0%, #FF66B3 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        fontWeight: 700,
                        fontSize: '1rem'
                    }}>
                        Civic Warriors
                    </span>
                    🛡️
                </p>
            </div>
        </footer>
    );
}
