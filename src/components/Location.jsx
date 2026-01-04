import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, ExternalLink } from 'lucide-react';

export default function Location() {
    const date = new Date();
    const hour = date.getHours();
    const isOpen = hour >= 4 && hour < 22;

    const contactItems = [
        {
            icon: MapPin,
            title: 'Address',
            content: 'Carsadang Bago II, Imus, 4103 Cavite',
            action: { label: 'Get Directions', href: 'https://maps.app.goo.gl/vbDDcEEY9uMYPgxN8' },
            color: '#3b82f6',
            bgColor: 'rgba(59, 130, 246, 0.1)',
        },
        {
            icon: Clock,
            title: 'Operating Hours',
            content: '4:00 AM - 10:00 PM (Daily)',
            badge: isOpen ? { text: 'Open Now', color: '#22c55e' } : { text: 'Closed', color: '#ef4444' },
            color: '#f97316',
            bgColor: 'rgba(249, 115, 22, 0.1)',
        },
        {
            icon: Phone,
            title: 'Contact Us',
            content: '0917 876 3349',
            action: { label: 'Call Now', href: 'tel:09178763349', isPrimary: true },
            color: '#a855f7',
            bgColor: 'rgba(168, 85, 247, 0.1)',
        },
    ];

    return (
        <section id="location" style={{
            padding: '6rem 0',
            background: 'white',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Decorative Background */}
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '50%',
                height: '100%',
                background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.03) 0%, rgba(59, 130, 246, 0.03) 100%)',
                zIndex: 0,
            }}></div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '4rem',
                    alignItems: 'center',
                }}>
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <motion.span
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 1rem',
                                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
                                borderRadius: '9999px',
                                color: '#3b82f6',
                                fontWeight: 600,
                                fontSize: '0.85rem',
                                letterSpacing: '0.05em',
                                textTransform: 'uppercase',
                                marginBottom: '1rem',
                                border: '1px solid rgba(59, 130, 246, 0.15)',
                            }}
                        >
                            <Navigation size={14} />
                            Visit Us
                        </motion.span>

                        <h2 style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: 'clamp(2rem, 5vw, 3rem)',
                            fontWeight: 700,
                            color: 'var(--text-main)',
                            lineHeight: 1.1,
                            marginBottom: '1.5rem',
                        }}>
                            Find Us in
                            <br />
                            <span style={{
                                background: 'linear-gradient(135deg, #16a34a 0%, #22c55e 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}>Carsadang Bago II</span>
                        </h2>

                        <p style={{
                            color: 'var(--text-muted)',
                            fontSize: '1.125rem',
                            lineHeight: 1.7,
                            marginBottom: '2.5rem',
                            maxWidth: '450px',
                        }}>
                            Conveniently located for all your daily needs.
                            Stop by on your way home — we're just around the corner!
                        </p>

                        {/* Contact Cards */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            {contactItems.map((item, index) => (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                    whileHover={{ x: 5 }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: '1rem',
                                        padding: '1.25rem',
                                        background: 'var(--bg-subtle)',
                                        borderRadius: '1rem',
                                        border: '1px solid rgba(0, 0, 0, 0.04)',
                                        transition: 'all 0.3s ease',
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.background = 'white';
                                        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.background = 'var(--bg-subtle)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        borderRadius: '0.75rem',
                                        background: item.bgColor,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}>
                                        <item.icon size={22} color={item.color} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h4 style={{
                                            fontWeight: 600,
                                            fontSize: '1rem',
                                            color: 'var(--text-main)',
                                            marginBottom: '0.35rem',
                                        }}>
                                            {item.title}
                                        </h4>
                                        <p style={{
                                            color: 'var(--text-muted)',
                                            fontSize: '0.95rem',
                                            marginBottom: item.action || item.badge ? '0.75rem' : 0,
                                        }}>
                                            {item.content}
                                        </p>
                                        {item.badge && (
                                            <span style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: '0.4rem',
                                                padding: '0.35rem 0.75rem',
                                                background: `${item.badge.color}15`,
                                                color: item.badge.color,
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                            }}>
                                                <span style={{
                                                    width: '6px',
                                                    height: '6px',
                                                    borderRadius: '50%',
                                                    background: item.badge.color,
                                                    boxShadow: `0 0 8px ${item.badge.color}`,
                                                }}></span>
                                                {item.badge.text}
                                            </span>
                                        )}
                                        {item.action && (
                                            <motion.a
                                                href={item.action.href}
                                                target={item.action.href.startsWith('http') ? '_blank' : undefined}
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.98 }}
                                                style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '0.4rem',
                                                    padding: item.action.isPrimary ? '0.6rem 1.25rem' : '0.35rem 0',
                                                    background: item.action.isPrimary
                                                        ? 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)'
                                                        : 'transparent',
                                                    color: item.action.isPrimary ? 'white' : 'var(--primary)',
                                                    borderRadius: item.action.isPrimary ? '9999px' : 0,
                                                    fontSize: '0.85rem',
                                                    fontWeight: 600,
                                                    textDecoration: 'none',
                                                    boxShadow: item.action.isPrimary
                                                        ? '0 4px 12px rgba(22, 163, 74, 0.25)'
                                                        : 'none',
                                                }}
                                            >
                                                {item.action.label}
                                                <ExternalLink size={14} />
                                            </motion.a>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Map */}
                    <motion.div
                        className="location-map"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        style={{
                            height: '500px',
                            minHeight: '350px',
                            borderRadius: '1.5rem',
                            overflow: 'hidden',
                            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.12)',
                            border: '4px solid white',
                            position: 'relative',
                        }}
                    >
                        {/* Map Overlay Gradient */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '60px',
                            background: 'linear-gradient(to bottom, rgba(255,255,255,0.5) 0%, transparent 100%)',
                            zIndex: 1,
                            pointerEvents: 'none',
                        }}></div>
                        <iframe
                            width="100%"
                            height="100%"
                            style={{ border: 0, display: 'block' }}
                            loading="lazy"
                            allowFullScreen
                            src={`https://www.google.com/maps/embed/v1/place?q=place_id:${import.meta.env.VITE_GOOGLE_MAPS_PLACE_ID}&key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}`}
                            title="Urban Fresh Carbag Location"
                        ></iframe>
                    </motion.div>
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    #location .container > div {
                        grid-template-columns: 1fr !important;
                    }
                    .location-map {
                        height: 350px !important;
                        min-height: 300px !important;
                        margin-top: 1rem;
                    }
                }
                @media (max-width: 480px) {
                    .location-map {
                        height: 300px !important;
                        min-height: 280px !important;
                        border-radius: 1rem !important;
                        border-width: 3px !important;
                    }
                }
            `}</style>
        </section>
    );
}
