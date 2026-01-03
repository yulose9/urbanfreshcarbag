import { useState, useEffect } from 'react';
import { Store, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#showcase', label: 'What We Offer' },
        { href: '#benefits', label: 'Why Us' },
        { href: '#location', label: 'Find Us' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
            style={{
                background: scrolled
                    ? 'rgba(255, 255, 255, 0.95)'
                    : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: scrolled
                    ? '0 4px 30px rgba(0, 0, 0, 0.08)'
                    : 'none',
                borderBottom: scrolled
                    ? '1px solid rgba(0, 0, 0, 0.05)'
                    : '1px solid transparent',
                transition: 'all 0.3s ease',
            }}
        >
            <div className="container nav-content">
                {/* Logo */}
                <motion.a
                    href="#"
                    className="brand"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        textDecoration: 'none',
                    }}
                >
                    <div style={{
                        background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                        padding: '0.5rem',
                        borderRadius: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)',
                    }}>
                        <Store size={22} color="white" />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                        <span style={{
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            fontSize: '1.25rem',
                            color: 'var(--text-main)',
                        }}>Urban Fresh</span>
                        <span style={{
                            fontSize: '0.65rem',
                            color: 'var(--text-muted)',
                            fontWeight: 500,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                        }}>Supermarket</span>
                    </div>
                </motion.a>

                {/* Desktop Navigation */}
                <div className="nav-links-desktop" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                }}>
                    {navLinks.map((link) => (
                        <motion.a
                            key={link.href}
                            href={link.href}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                padding: '0.5rem 1rem',
                                fontWeight: 500,
                                fontSize: '0.9rem',
                                textDecoration: 'none',
                                color: 'var(--text-secondary)',
                                borderRadius: '0.5rem',
                                transition: 'all 0.2s ease',
                                position: 'relative',
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.color = 'var(--primary)';
                                e.target.style.background = 'rgba(22, 163, 74, 0.08)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.color = 'var(--text-secondary)';
                                e.target.style.background = 'transparent';
                            }}
                        >
                            {link.label}
                        </motion.a>
                    ))}
                    <motion.a
                        href="tel:09178763349"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        style={{
                            marginLeft: '0.5rem',
                            padding: '0.6rem 1.25rem',
                            background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                            color: 'white',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            textDecoration: 'none',
                            borderRadius: '9999px',
                            boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)',
                            transition: 'all 0.2s ease',
                        }}
                    >
                        Call Now
                    </motion.a>
                </div>

                {/* Mobile Menu Button */}
                <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="mobile-menu-btn"
                    style={{
                        display: 'none',
                        background: 'none',
                        border: 'none',
                        padding: '0.5rem',
                        cursor: 'pointer',
                        color: 'var(--text-main)',
                    }}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </motion.button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-menu"
                        style={{
                            background: 'white',
                            borderTop: '1px solid rgba(0, 0, 0, 0.05)',
                            overflow: 'hidden',
                        }}
                    >
                        <div className="container" style={{ padding: '1rem' }}>
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={{
                                        display: 'block',
                                        padding: '0.75rem 0',
                                        fontWeight: 500,
                                        textDecoration: 'none',
                                        color: 'var(--text-secondary)',
                                        borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                                    }}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="tel:09178763349"
                                style={{
                                    display: 'block',
                                    marginTop: '1rem',
                                    padding: '0.75rem',
                                    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                                    color: 'white',
                                    fontWeight: 600,
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    borderRadius: '0.75rem',
                                }}
                            >
                                Call Now
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
                @media (max-width: 768px) {
                    .nav-links-desktop {
                        display: none !important;
                    }
                    .mobile-menu-btn {
                        display: block !important;
                    }
                }
            `}</style>
        </motion.nav>
    );
}
