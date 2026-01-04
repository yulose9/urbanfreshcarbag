import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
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
        { href: '#contact', label: 'Contact' },
    ];

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            padding: '1rem',
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'none',
        }}>
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
                style={{
                    background: scrolled
                        ? 'rgba(255, 255, 255, 0.95)'
                        : 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    boxShadow: scrolled
                        ? '0 8px 32px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.08)'
                        : '0 4px 24px rgba(0, 0, 0, 0.08)',
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    borderRadius: '9999px',
                    padding: '0.75rem 1.5rem',
                    transition: 'all 0.3s ease',
                    maxWidth: '1200px',
                    width: '100%',
                    pointerEvents: 'auto',
                }}
            >
                <div className="nav-content" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}>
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
                        <img
                            src="/urbanfreshcarbaglogo.svg"
                            alt="Urban Fresh Logo"
                            style={{
                                height: '45px',
                                width: '45px',
                                objectFit: 'contain'
                            }}
                        />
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

            {/* Mobile Menu - Creative Slide Down */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, y: -10 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            position: 'absolute',
                            top: '100%',
                            left: '1rem',
                            right: '1rem',
                            marginTop: '0.5rem',
                            background: 'rgba(255, 255, 255, 0.98)',
                            backdropFilter: 'blur(20px)',
                            WebkitBackdropFilter: 'blur(20px)',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            borderRadius: '1.5rem',
                            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.15)',
                            overflow: 'hidden',
                            pointerEvents: 'auto',
                            zIndex: 40,
                        }}
                    >
                        <div style={{ padding: '1.25rem' }}>
                            {navLinks.map((link, index) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        padding: '1rem 1.25rem',
                                        fontWeight: 500,
                                        fontSize: '1rem',
                                        textDecoration: 'none',
                                        color: 'var(--text-main)',
                                        borderRadius: '1rem',
                                        marginBottom: '0.5rem',
                                        background: 'transparent',
                                        transition: 'all 0.2s ease',
                                        position: 'relative',
                                    }}
                                    onTouchStart={(e) => {
                                        e.currentTarget.style.background = 'linear-gradient(135deg, rgba(22, 163, 74, 0.1) 0%, rgba(22, 163, 74, 0.05) 100%)';
                                        e.currentTarget.style.color = 'var(--primary)';
                                        e.currentTarget.style.transform = 'translateX(4px)';
                                    }}
                                    onTouchEnd={(e) => {
                                        e.currentTarget.style.background = 'transparent';
                                        e.currentTarget.style.color = 'var(--text-main)';
                                        e.currentTarget.style.transform = 'translateX(0)';
                                    }}
                                >
                                    <span style={{
                                        width: '4px',
                                        height: '4px',
                                        borderRadius: '50%',
                                        background: 'var(--primary)',
                                        marginRight: '0.75rem',
                                        opacity: 0.5,
                                    }}></span>
                                    {link.label}
                                </motion.a>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                                style={{
                                    marginTop: '0.5rem',
                                    paddingTop: '1rem',
                                    borderTop: '1px solid rgba(0, 0, 0, 0.06)',
                                }}
                            >
                                <a
                                    href="tel:09178763349"
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={{
                                        display: 'block',
                                        padding: '1rem',
                                        background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                                        color: 'white',
                                        fontWeight: 600,
                                        fontSize: '1rem',
                                        textAlign: 'center',
                                        textDecoration: 'none',
                                        borderRadius: '9999px',
                                        boxShadow: '0 4px 16px rgba(22, 163, 74, 0.3)',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    📞 Call Now
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
